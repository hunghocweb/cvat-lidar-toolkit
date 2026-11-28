(function installCvatLidarDisplay() {
    "use strict";

    const stopKey = Symbol.for("cvat-3d-tools.lidar.stop");
    if (globalThis[stopKey]) return;
    const jobRoute = () => location.pathname.match(/^\/tasks\/\d+\/jobs\/\d+\/?$/)?.[0]?.replace(/\/$/,"");
    const vinFastFrame = () => /(?:^|[\\/])s0[1-5]f\d+\.pcd$/i.test(
        document.querySelector(".cvat-player-filename-wrapper")?.textContent.trim() || "",
    );
    const gridName = "cvat-lidar-ground-reference";
    const gridPreference = "cvat-lidar-show-ground-grid";
    const colorPreference = "cvat-lidar-height-colors";
    const palettePreference = "cvat-lidar-custom-palette";
    const groundOffsetPreference = "cvat-lidar-ground-offset:";
    const gridSpacingPreference = "cvat-lidar-grid-spacing";
    const detailPointSize = 3;
    const defaultEndpoints = { low:"#5085ef", high:"#ffbd69" };
    const number = new Intl.NumberFormat("vi-VN", { maximumSignificantDigits: 5 });
    const offsetNumber = new Intl.NumberFormat("vi-VN",{minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:"exceptZero"});
    let refreshActiveDisplay = () => {};
    let active = null;
    const modeColors = [
        [-0.45, "#314f9b"], [-0.05, "#5085ef"], [0.24, "#479ff6"],
        [0.58, "#25d9e9"], [1.13, "#9d87ff"], [1.90, "#c58aff"],
        [3.20, "#ffbd69"], [6.00, "#f9e0b9"],
    ];

    function viewFrom(host) {
        const fiberKey = Object.keys(host).find(key => key.startsWith("__reactFiber"));
        for (let fiber = host[fiberKey]; fiber; fiber = fiber.return) {
            for (let hook = fiber.memoizedState, i = 0; hook && i < 16; hook = hook.next, i++) {
                const state = hook.memoizedState;
                const selected = state?.value;
                const view = state?.canvas?.view ?? state?.canvasInstance?.view ??
                    selected?.canvas?.view ?? selected?.canvasInstance?.view;
                if (view?.views?.perspective?.renderer) return view;
            }
        }
        return null;
    }

    function quantile(sorted, fraction) {
        return sorted[Math.floor((sorted.length - 1) * fraction)];
    }

    function sweepGround(sample, half, vf, ceiling, binWidth) {
        const sectorCount = 36;
        const radialStep = .6;
        const outerRadius = vf ? 24 : Math.min(24,Math.max(12,half*.65));
        const innerRadius = vf ? 3 : 2;
        const heightStep = Math.min(.14,Math.max(.06,binWidth));
        const cells = new Map();
        for (const [x,y,z] of sample) {
            const r2 = x*x + y*y;
            if (r2 < innerRadius**2 || r2 > outerRadius**2) continue;
            const ring = Math.floor(Math.sqrt(r2)/radialStep);
            const angle = Math.atan2(y,x);
            const sector = Math.min(sectorCount-1,Math.floor((angle+Math.PI)*sectorCount/(2*Math.PI)));
            const key = ring*sectorCount+sector;
            if (!cells.has(key)) cells.set(key,{ring,sector,heights:[]});
            cells.get(key).heights.push(z);
        }
        const levels = new Map();
        for (const {ring,sector,heights} of cells.values()) {
            if (heights.length < 2) continue;
            heights.sort((a,b) => a-b);
            const floor = quantile(heights,.20);
            if (floor > ceiling) continue;
            const key = Math.round(floor/heightStep);
            if (!levels.has(key)) levels.set(key,[]);
            levels.get(key).push({ring,sector,floor});
        }
        const supported = [];
        for (const [key,level] of levels) {
            const arc = [...(levels.get(key-1) || []),...level,...(levels.get(key+1) || [])];
            const bearings = new Set(arc.map(({sector}) => sector)).size;
            const radii = new Set(arc.map(({ring}) => ring)).size;
            if (bearings < 5 || radii < 3 || arc.length < 15) continue;
            const heights = arc.map(({floor}) => floor).sort((a,b) => a-b);
            const coverage = bearings*Math.min(radii,8) + arc.length*.75;
            supported.push({z:quantile(heights,.5),coverage});
        }
        if (!supported.length) return null;
        const strongest = Math.max(...supported.map(({coverage}) => coverage));
        return Math.min(...supported.filter(({coverage}) => coverage >= strongest*.90).map(({z}) => z));
    }

    function fitGeometry(points, vf) {
        const data = points.geometry.getAttribute("position").array;
        const stride = Math.max(1, Math.floor(data.length / 3 / 10000));
        const xValues = [], yValues = [], zValues = [], sample = [];
        for (let i = 0; i < data.length; i += 3 * stride) {
            const x = data[i], y = data[i + 1], z = data[i + 2];
            if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) continue;
            xValues.push(x);
            yValues.push(y);
            zValues.push(z);
            sample.push([x, y, z]);
        }
        if (!sample.length) return null;
        for (const axis of [xValues, yValues, zValues]) axis.sort((a, b) => a - b);

        const x05 = quantile(xValues, .05), x95 = quantile(xValues, .95);
        const y05 = quantile(yValues, .05), y95 = quantile(yValues, .95);
        const low = quantile(zValues, .02), high = quantile(zValues, .98);
        const centerX = vf ? 0 : (x05 + x95) / 2;
        const centerY = vf ? 0 : (y05 + y95) / 2;
        const radius = vf ? 50 : Math.max(x95 - x05, y95 - y05, (high - low) * .5, .01) * .59;
        const stepBase = 10 ** Math.floor(Math.log10(radius / 10));
        const step = vf ? 5 : [1, 2, 5, 10].map(n => n * stepBase)
            .find(candidate => candidate >= radius / 12) || stepBase * 10;
        const half = Math.ceil(radius / step) * step;
        const unit = vf ? 1 : Math.max((high - low) / 6, step * .16);
        const ceiling = vf ? -1.05 : quantile(zValues, .55) + Math.max((high - low) * .025, unit * .05);
        const bottom = vf ? -3.5 : low - Math.max((high - low) * .16, unit * .1);
        const binWidth = vf ? .1 : Math.max((high - low) * .009, step * .015);
        const bins = new Map();
        const nearbyRadius2 = (vf ? 12 : half * .30) ** 2;
        for (const [x, y, z] of sample) {
            const distance2 = (x - centerX) ** 2 + (y - centerY) ** 2;
            if (distance2 > nearbyRadius2 || (vf && distance2 < 9) || z < bottom || z > ceiling) continue;
            const key = Math.round(z / binWidth);
            if (!bins.has(key)) bins.set(key, []);
            bins.get(key).push(z);
        }
        const peak = [...bins.values()].reduce((best, bin) => bin.length > best.length ? bin : best, []);
        peak.sort((a, b) => a - b);
        const fallback = peak.length >= 12 ? quantile(peak,.50) : vf ? -1.73 : quantile(zValues,.08);
        const ground = sweepGround(sample,half,vf,ceiling,binWidth) ?? fallback;
        return {centerX, centerY, step, half, ground, unit, vf};
    }

    function lineSegments(helper, vertices, color, opacity, name) {
        const line = helper.clone(false);
        const Position = helper.geometry.getAttribute("position").constructor;
        line.geometry = new helper.geometry.constructor();
        line.geometry.setAttribute("position", new Position(new Float32Array(vertices), 3));
        line.material = helper.material.clone();
        line.material.color.set(color);
        line.material.vertexColors = false;
        line.material.transparent = true;
        line.material.opacity = opacity;
        line.material.depthWrite = false;
        line.name = name;
        line.position.set(0, 0, 0);
        line.raycast = () => {};
        return line;
    }

    function levelGroundCamera(renderer, scene, camera) {
        const originalRender = renderer.render;
        const orientation = camera.quaternion.clone();
        const nativeOrientation = orientation.clone();
        const levelOrientation = orientation.clone();
        const axis = camera.position.clone();
        let checked = false, adjusted = false;

        function renderLevel(activeScene, activeCamera, ...args) {
            if (activeScene === scene && activeCamera === camera &&
                (camera.parent || !checked || !camera.quaternion.equals(levelOrientation))) {
                camera.getWorldQuaternion(orientation);
                const rightZ = axis.set(1,0,0).applyQuaternion(orientation).z;
                const upZ = axis.set(0,1,0).applyQuaternion(orientation).z;
                const roll = Math.atan2(-rightZ, upZ);
                adjusted = Math.hypot(rightZ, upZ) > 1e-6 && Math.abs(roll) > 1e-7;
                if (adjusted) {
                    nativeOrientation.copy(camera.quaternion);
                    // Local Z points along the optical axis, so position and viewing direction stay fixed.
                    camera.rotateZ(roll);
                }
                levelOrientation.copy(camera.quaternion);
                checked = true;
            }
            return originalRender.call(this,activeScene,activeCamera,...args);
        }

        renderer.render = renderLevel;
        return () => {
            if (renderer.render === renderLevel) renderer.render = originalRender;
            if (adjusted && camera.quaternion.equals(levelOrientation)) camera.quaternion.copy(nativeOrientation);
        };
    }

    function mountGroundGuide(renderView, groundHeight) {
        const { scene, renderer, camera } = renderView;
        const restoreCamera = levelGroundCamera(renderer,scene,camera);
        const canvas = renderer.domElement;
        let host = null;
        const center = camera.position.clone();
        const edge = center.clone();
        const overlay = document.createElement("div");
        overlay.className = "cvat-lidar-ground-guide";
        overlay.setAttribute("aria-hidden", "true");
        Object.assign(overlay.style, {
            position:"absolute", inset:"0", overflow:"hidden", pointerEvents:"none",
        });
        overlay.hidden = true;
        const line = document.createElement("div");
        Object.assign(line.style, {
            position:"absolute", left:"50%", top:"50%", height:"2px", background:"#79e8d6",
            boxShadow:"0 1px 2px rgba(0,0,0,.85)",
        });
        line.className = "cvat-lidar-ground-line";
        const notice = document.createElement("span");
        notice.className = "cvat-lidar-ground-outside";
        notice.textContent = "Mặt đất ngoài khung";
        Object.assign(notice.style, {
            position:"absolute", left:"6px", padding:"2px 6px", borderRadius:"3px",
            background:"#14232e", color:"#a8f0e4", font:"600 11px/16px system-ui, sans-serif",
        });
        overlay.append(line, notice);

        const previous = scene.onAfterRender;
        let position = null;
        let width = 0, height = 0, lastTransform = "";
        function releaseHost() {
            overlay.remove();
            if (position !== null && host.style.position === "relative") host.style.position = position;
            position = null;
            host = null;
        }
        function afterRender(...args) {
            previous?.apply(this, args);
            const ground = groundHeight(scene);
            const parent = canvas.parentElement;
            const w = canvas.clientWidth, h = canvas.clientHeight;
            if (ground === undefined || !parent || !w || !h) {
                overlay.hidden = true;
                return;
            }

            // Intersect world Z = ground with the middle of CVAT's orthographic editing slice.
            center.set(0, 0, 0).unproject(camera);
            const rightZ = edge.set(1, 0, 0).unproject(camera).z - center.z;
            const downZ = edge.set(0, -1, 0).unproject(camera).z - center.z;
            const delta = ground - center.z;
            if (!Number.isFinite(delta)) {
                overlay.hidden = true;
                return;
            }

            const x = 2 * rightZ / w, y = 2 * downZ / h;
            const gradient = x * x + y * y;
            if (!Number.isFinite(gradient) || gradient < 1e-16) {
                overlay.hidden = true;
                return;
            }
            if (host !== parent || !overlay.isConnected) {
                releaseHost();
                host = parent;
                if (getComputedStyle(host).position === "static") {
                    position = host.style.position;
                    host.style.position = "relative";
                }
                host.append(overlay);
            }
            const outside = Math.abs(delta) > Math.abs(rightZ) + Math.abs(downZ);
            line.hidden = outside;
            notice.hidden = !outside;
            overlay.hidden = false;
            if (outside) {
                const below = y * delta > 0;
                notice.style.top = below ? "auto" : "6px";
                notice.style.bottom = below ? "6px" : "auto";
                return;
            }

            if (w !== width || h !== height) {
                width = w;
                height = h;
                line.style.width = `${2 * Math.hypot(w, h)}px`;
            }
            const distance = delta / gradient;
            const angle = Math.atan2(-x, y);
            const transform = `translate(${(x * distance).toFixed(2)}px,${(y * distance).toFixed(2)}px) translate(-50%,-50%) rotate(${angle.toFixed(5)}rad)`;
            if (transform !== lastTransform) {
                line.style.transform = transform;
                lastTransform = transform;
            }
        }
        scene.onAfterRender = afterRender;
        return () => {
            if (scene.onAfterRender === afterRender) scene.onAfterRender = previous;
            restoreCamera();
            releaseHost();
        };
    }

    function gridStrips(helper, template, vertices, width) {
        if (!template) return lineSegments(helper, vertices, "#79adc9", .60, gridName);
        const triangles = [];
        for (let i = 0; i < vertices.length; i += 6) {
            const [x1, y1, z, x2, y2] = vertices.slice(i, i + 6);
            const scale = width * .5 / Math.hypot(x2 - x1, y2 - y1);
            const nx = (y1 - y2) * scale;
            const ny = (x2 - x1) * scale;
            const leftStart = [x1 + nx, y1 + ny, z], rightStart = [x1 - nx, y1 - ny, z];
            const leftEnd = [x2 + nx, y2 + ny, z], rightEnd = [x2 - nx, y2 - ny, z];
            triangles.push(...leftStart, ...rightStart, ...leftEnd, ...rightStart, ...rightEnd, ...leftEnd);
        }
        const geometry = new helper.geometry.constructor();
        const Position = helper.geometry.getAttribute("position").constructor;
        geometry.setAttribute("position", new Position(new Float32Array(triangles), 3));
        const material = template.material.clone();
        material.color.set("#79adc9");
        material.visible = true;
        material.transparent = true;
        material.opacity = .60;
        material.depthWrite = false;
        const strip = new template.constructor(geometry, material);
        strip.name = gridName;
        strip.raycast = () => {};
        return strip;
    }

    function makeGrid(helper, template, frame, gridSpacing) {
        const {centerX, centerY, step, half, ground, vf} = frame;
        const minor = [], major = [];
        const z = ground;
        const spacing = step * gridSpacing / 2;
        const lines = Math.floor(half / spacing + 1e-9);
        for (let line = -lines; line <= lines; line++) {
            const vertices = line % 2 === 0 ? major : minor;
            const x = centerX + line * spacing, y = centerY + line * spacing;
            vertices.push(centerX - half, y, z, centerX + half, y, z);
            if (line !== 0) vertices.push(x, centerY - half, z, x, centerY + half, z);
        }
        if (half - lines * spacing > half * 1e-8) {
            const lowX = centerX - half, highX = centerX + half;
            const lowY = centerY - half, highY = centerY + half;
            major.push(lowX, lowY, z, highX, lowY, z, lowX, highY, z, highX, highY, z,
                lowX, lowY, z, lowX, highY, z, highX, lowY, z, highX, highY, z);
        }
        const axis = [
            centerX, centerY - half, z, centerX, centerY + half, z,
        ];
        if (vf) {
            for (const side of [-1, 1]) {
                axis.push(centerX + side * step * .4, centerY - half + step * .8, z, centerX, centerY - half, z);
            }
        }
        const grid = gridStrips(helper, template, major, step * .045 * Math.min(1, gridSpacing));
        grid.userData = { majorLines: major.length / 6, minorLines: minor.length / 6 };
        grid.add(lineSegments(helper, minor, "#5682a1", .36, "minor"));
        grid.add(lineSegments(helper, axis, "#c1e9fc", .85, "centerline"));
        return grid;
    }

    function savedGridSpacing() {
        const value = Number(localStorage.getItem(gridSpacingPreference) || 1);
        return value >= .4 && value <= 4 ? value : 1;
    }

    function savedGroundOffset(key) {
        const value = Number(localStorage.getItem(key));
        return Number.isFinite(value) && Math.abs(value) <= 2 ? value : 0;
    }

    function savedPalette() {
        try {
            const palette = JSON.parse(localStorage.getItem(palettePreference));
            const isHex = color => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color);
            if (isHex(palette?.low) && isHex(palette?.high)) return palette;
        } catch {
            // Invalid saved colors restore the standard palette.
        }
        return null;
    }

    function makePointColors(points, original, frame, palette) {
        const positions = points.geometry.getAttribute("position").array;
        const Color = points.material.color.constructor;
        const stops = palette ? [[0, palette.low], [3.2, palette.high]] : modeColors;
        const colors = stops.map(([height, hex]) => [height, new Color(hex)]);
        const result = new Float32Array(positions.length);
        const shade = palette ? .13 : .23;
        for (let offset = 0; offset < positions.length; offset += 3) {
            const relative = (positions[offset + 2] - frame.ground) / frame.unit;
            if (!Number.isFinite(relative)) continue;
            const height = Math.max(colors[0][0], Math.min(colors.at(-1)[0], relative));
            let index = 1;
            while (index < colors.length - 1 && height > colors[index][0]) index++;
            const [a, low] = colors[index - 1], [b, high] = colors[index];
            const fraction = (height - a) / (b - a);
            const reflectance = original ? Math.max(0, Math.min(1, original[offset])) : .5;
            const brightness = 1 - shade + shade * Math.sqrt(reflectance);
            result[offset] = (low.r + (high.r - low.r) * fraction) * brightness;
            result[offset + 1] = (low.g + (high.g - low.g) * fraction) * brightness;
            result[offset + 2] = (low.b + (high.b - low.b) * fraction) * brightness;
        }
        return result;
    }

    function makePanel(toolbar) {
        const panel = document.createElement("div");
        panel.className = "cvat-lidar-display-control";
        Object.assign(panel.style, {
            flex:"1 1 650px", minWidth:"0", background:"#14232e", lineHeight:"normal",
            borderTop:"1px solid #395267",
        });
        const row = document.createElement("div");
        row.className = "cvat-lidar-controls-row";
        Object.assign(row.style, {
            display:"flex", flexWrap:"wrap", alignItems:"center", gap:"5px", padding:"3px 10px",
        });
        const style = document.createElement("style");
        style.textContent = `
            .cvat-annotation-header.cvat-3d-tools-header {
                display: flex;
                flex-wrap: wrap;
                align-content: flex-start;
                height: auto;
                flex-shrink: 0;
            }
            .cvat-3d-tools-header > :first-child:not(.cvat-lidar-display-control):not(.cvat-vf-camera-layers) {
                flex: 0 0 100%;
            }
        `;
        panel.append(row,style);

        const button = title => {
            const control = document.createElement("button");
            control.type = "button";
            control.textContent = title;
            Object.assign(control.style, {
                background:"#14232e", color:"#ecf5ff", border:"1px solid #46617a", borderRadius:"4px",
                font:"600 12px/16px system-ui, sans-serif", padding:"5px 9px", cursor:"pointer", pointerEvents:"auto",
            });
            row.append(control);
            return control;
        };

        const grid = button("Lưới");
        grid.title = "Bật hoặc tắt mặt phẳng tham chiếu ước lượng từ các điểm LiDAR";
        const spacing = document.createElement("input");
        spacing.type = "range";
        spacing.min = ".4";
        spacing.max = "4";
        spacing.step = ".2";
        spacing.setAttribute("aria-label", "Khoảng cách vạch lưới");
        spacing.title = "Kéo để chỉnh khoảng cách giữa hai vạch lưới";
        Object.assign(spacing.style, {
            width:"72px", height:"22px", margin:"0 3px 0 0", accentColor:"#79badb",
            cursor:"ew-resize", pointerEvents:"auto",
        });
        row.append(spacing);
        const groundControl = document.createElement("label");
        groundControl.title = "Căn cao độ lưới theo mặt đường";
        Object.assign(groundControl.style,{
            display:"inline-flex",alignItems:"center",gap:"5px",padding:"3px 7px",whiteSpace:"nowrap",
            background:"#14232e",color:"#ecf5ff",border:"1px solid #46617a",borderRadius:"4px",
            font:"600 11px/16px system-ui, sans-serif",pointerEvents:"auto",
        });
        const groundHeight = document.createElement("input");
        groundHeight.type = "range";
        groundHeight.min = "-2";
        groundHeight.max = "2";
        groundHeight.step = ".02";
        groundHeight.value = "0";
        groundHeight.setAttribute("aria-label","Cao độ lưới");
        groundHeight.title = "Kéo sang trái để hạ lưới";
        Object.assign(groundHeight.style,{width:"72px",height:"18px",margin:"0",accentColor:"#79badb",cursor:"ew-resize"});
        const groundValue = document.createElement("output");
        groundValue.style.fontVariantNumeric = "tabular-nums";
        groundControl.append("Z lưới",groundHeight,groundValue);
        row.append(groundControl);
        const groundReset = button("Tự động");
        groundReset.title = "Khôi phục cao độ lưới tự động";
        groundReset.hidden = true;
        const color = button("Màu theo độ cao");
        color.title = "Bật hoặc tắt bảng màu LiDAR theo độ cao so với mặt đất";

        const legend = document.createElement("div");
        legend.title = "Xanh lam: mặt đường · Xanh ngọc: thấp · Tím: trung bình · Hổ phách: cao";
        Object.assign(legend.style, {
            display:"flex", alignItems:"center", gap:"6px", padding:"4px 7px",
            background:"#101b26", borderRadius:"4px", color:"#dbe9fb", font:"500 11px/16px system-ui, sans-serif",
        });
        const bar = document.createElement("span");
        Object.assign(bar.style, {
            display:"inline-block", width:"64px", height:"6px", borderRadius:"3px",
            background:"linear-gradient(90deg,#5085ef,#25d9e9,#a78bff,#ffbd69)",
        });
        bar.setAttribute("aria-hidden", "true");
        legend.append("Thấp", bar, "Cao");
        row.append(legend);

        const paletteToggle = button("Chọn màu");
        paletteToggle.setAttribute("aria-controls","cvat-lidar-palette");
        paletteToggle.setAttribute("aria-expanded","false");

        const options = document.createElement("div");
        options.id = "cvat-lidar-palette";
        options.hidden = true;
        Object.assign(options.style, {
            flexWrap:"wrap", alignItems:"center", gap:"8px", padding:"5px 10px",
            color:"#ecf5ff", borderTop:"1px solid #395267",
            font:"600 12px/16px system-ui, sans-serif",
        });
        paletteToggle.addEventListener("click", () => {
            options.hidden = !options.hidden;
            options.style.display = options.hidden ? "" : "flex";
            paletteToggle.setAttribute("aria-expanded",String(!options.hidden));
        });
        const picker = text => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "color";
            Object.assign(label.style, {display:"inline-flex", alignItems:"center", gap:"5px", whiteSpace:"nowrap"});
            Object.assign(input.style, {
                width:"36px", height:"28px", padding:"2px", background:"#203446",
                border:"1px solid #6c8aaa", borderRadius:"4px", cursor:"pointer",
            });
            label.append(text, input);
            options.append(label);
            return input;
        };
        const low = picker("Điểm thấp");
        const high = picker("Điểm cao");
        const reset = document.createElement("button");
        reset.type = "button";
        reset.textContent = "Mặc định";
        reset.title = "Khôi phục bảng màu mặc định";
        Object.assign(reset.style, {
            font:"600 12px/16px system-ui, sans-serif", color:"#ecf5ff", background:"#24394c",
            border:"1px solid #6c8aaa", borderRadius:"4px", padding:"5px 8px", cursor:"pointer",
        });
        options.append(reset);
        panel.append(options);
        panel.addEventListener("keydown", event => event.stopPropagation());
        toolbar.classList.add("cvat-3d-tools-header");
        toolbar.insertBefore(panel,toolbar.querySelector(":scope > .cvat-vf-camera-layers"));
        return {panel,grid,spacing,groundHeight,groundValue,groundReset,color,legend,bar,low,high,reset};
    }

    function pickResizeEdge(mesh, camera, bounds, visibleAxes, clientX, clientY) {
        mesh.updateWorldMatrix(true,false);
        camera.updateWorldMatrix(true,false);
        const local = mesh.position.clone();
        const world = local.clone();
        const x = clientX - bounds.left, y = clientY - bounds.top;
        const project = (axis, side, alongAxis, along, depth) => {
            local.setScalar(0).setComponent(axis,side).setComponent(alongAxis,along).setComponent(visibleAxes[2],depth);
            world.copy(local).applyMatrix4(mesh.matrixWorld).project(camera);
            return {x:(world.x+1)*bounds.width/2, y:(1-world.y)*bounds.height/2, z:world.z};
        };
        let closest = null;
        const tolerance = 9;
        for (const [index,axis] of visibleAxes.slice(0,2).entries()) {
            const alongAxis = visibleAxes[1-index];
            for (const depth of [-.5,.5]) {
                for (const side of [-1,1]) {
                    const a = project(axis,side*.5,alongAxis,-.5,depth);
                    const b = project(axis,side*.5,alongAxis,.5,depth);
                    if ((a.z < -1 && b.z < -1) || (a.z > 1 && b.z > 1)) continue;
                    const dx = b.x-a.x, dy = b.y-a.y, length = Math.hypot(dx,dy);
                    if (length < 10) continue;
                    const along = ((x-a.x)*dx+(y-a.y)*dy)/length;
                    const inset = Math.min(12,length*.30);
                    if (along < inset || along > length-inset) continue;
                    const nx = -dy/length, ny = dx/length;
                    const distance = Math.abs((x-a.x)*nx+(y-a.y)*ny);
                    if (distance > tolerance || (closest && distance >= closest.distance)) continue;
                    const opposite = project(axis,-side*.5,alongAxis,-.5,depth);
                    const pixelsPerUnit = ((a.x-opposite.x)*nx+(a.y-opposite.y)*ny)/mesh.scale.getComponent(axis);
                    if (!Number.isFinite(pixelsPerUnit) || Math.abs(pixelsPerUnit) < .01) continue;
                    closest = {axis,side,nx,ny,pixelsPerUnit,distance};
                }
            }
        }
        return closest;
    }

    function mountEdgeResize(view) {
        const controller = new AbortController();
        const listen = {capture:true,signal:controller.signal};
        const model = view.model;
        const cursors = new Map();
        let drag = null;

        function setCursor(canvas, edge) {
            if (edge) {
                if (!cursors.has(canvas)) cursors.set(canvas, canvas.style.cursor);
                const direction = Math.round(Math.atan2(edge.ny,edge.nx)/(Math.PI/4));
                canvas.style.cursor = ["ew-resize","nwse-resize","ns-resize","nesw-resize"][(direction+4)%4];
            } else if (cursors.has(canvas)) {
                canvas.style.cursor = cursors.get(canvas);
                cursors.delete(canvas);
            }
        }

        function findEdge(canvas, camera, dimensions, event) {
            if (model?.mode !== "idle") return null;
            const clientID = model.data.activeElement?.clientID;
            if (clientID == null) return null;
            const id = Number(clientID);
            const object = view.drawnObjects?.[id];
            const mesh = object?.cuboid?.perspective;
            if (!mesh?.visible || object.data.lock || object.data.hidden || object.data.outside) return null;
            const bounds = canvas.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return null;
            const edge = pickResizeEdge(mesh,camera,bounds,dimensions,event.clientX,event.clientY);
            return edge && {edge,id,object,mesh};
        }

        function currentObject(action) {
            const object = view.drawnObjects?.[action.id];
            if (model.data.imageID !== action.frame || object?.cuboid !== action.cuboid) return false;
            const points = object.data.points;
            return points === action.points || (points?.length === action.points.length &&
                points.every((coordinate,index) => coordinate === action.points[index]));
        }

        function applySize(action, dragDistance) {
            const {axis,side} = action.edge;
            const previous = action.scale.getComponent(axis);
            const next = Math.max(Math.min(previous,.02),previous+dragDistance);
            const scale = action.scale.clone().setComponent(axis,next);
            const center = action.center.clone().addScaledVector(action.direction,side*(next-previous)/2);
            action.cuboid.setPosition(center.x,center.y,center.z);
            action.cuboid.setScale(scale.x,scale.y,scale.z);
            if (Number(model.data.activeElement?.clientID) === action.id && !view.drawnObjects[action.id].data.lock) {
                view.updateResizeHelperPos?.();
                view.updateRotationHelperPos?.();
            }
            return {center,scale,changed:Math.abs(next-previous)>1e-6};
        }

        function finish(commit) {
            if (!drag) return;
            const action = drag;
            drag = null;
            setCursor(action.canvas,null);
            if (action.canvas.hasPointerCapture(action.pointer)) action.canvas.releasePointerCapture(action.pointer);
            commit &&= model.mode === "edit";
            if (model.mode === "edit") model.mode = "idle";
            if (!currentObject(action)) return;
            const state = model.objects?.find(item => Number(item.clientID) === action.id);
            if (!commit || !action.latest?.changed || !state || state.lock || Number(model.data.activeElement?.clientID) !== action.id) {
                if (action.latest) applySize(action,0);
                return;
            }
            const {center,scale} = action.latest;
            const points = [...state.points];
            points.splice(0,3,center.x,center.y,center.z);
            points.splice(6,3,scale.x,scale.y,scale.z);
            view.translateReferencePlane?.(center);
            view.detachCamera?.();
            view.updateCameraFrustumPlane?.();
            view.views.perspective.renderer.domElement.dispatchEvent(new CustomEvent("canvas.edited",{
                cancelable:true, detail:{state,points},
            }));
        }

        const viewAxes = {side:[0,2,1],front:[1,2,0],top:[0,1,2]};
        for (const [name,dimensions] of Object.entries(viewAxes)) {
            const renderView = view.views[name];
            const canvas = renderView?.renderer?.domElement;
            const camera = renderView?.camera;
            if (!canvas || !camera?.isOrthographicCamera) continue;
            canvas.addEventListener("pointermove",event => {
                if (!drag) setCursor(canvas,findEdge(canvas,camera,dimensions,event)?.edge);
            },listen);
            canvas.addEventListener("pointerleave",() => { if (!drag) setCursor(canvas,null); },listen);
            canvas.addEventListener("mouseleave",event => { if (drag?.canvas === canvas) event.stopImmediatePropagation(); },listen);
            canvas.addEventListener("wheel",event => {
                if (drag?.canvas !== canvas) return;
                event.preventDefault();
                event.stopImmediatePropagation();
            },{...listen,passive:false});
            canvas.addEventListener("pointerdown",event => {
                if (event.button !== 0 || drag) return;
                const hit = findEdge(canvas,camera,dimensions,event);
                if (!hit) return;
                event.preventDefault();
                event.stopImmediatePropagation();
                const {edge,id,object,mesh} = hit;
                drag = {
                    canvas, edge, id, cuboid:object.cuboid, points:object.data.points, frame:model.data.imageID,
                    pointer:event.pointerId, x:event.clientX, y:event.clientY, center:mesh.position.clone(),
                    scale:mesh.scale.clone(),
                    direction:mesh.position.clone().setScalar(0).setComponent(edge.axis,1).applyQuaternion(mesh.quaternion),
                    latest:null,
                };
                model.mode = "edit";
                setCursor(canvas,edge);
                canvas.setPointerCapture(event.pointerId);
            },listen);
            canvas.addEventListener("lostpointercapture",event => { if (event.pointerId === drag?.pointer) finish(false); },listen);
        }

        window.addEventListener("pointermove",event => {
            if (event.pointerId !== drag?.pointer) return;
            if (model.mode !== "edit" || !currentObject(drag) || view.drawnObjects[drag.id].data.lock) {
                finish(false);
                return;
            }
            const {edge,x,y} = drag;
            const amount = ((event.clientX-x)*edge.nx+(event.clientY-y)*edge.ny)/edge.pixelsPerUnit;
            drag.latest = applySize(drag,amount);
            event.stopImmediatePropagation();
        },listen);
        window.addEventListener("pointerup",event => {
            if (event.pointerId !== drag?.pointer) return;
            event.stopImmediatePropagation();
            finish(true);
        },listen);
        window.addEventListener("pointercancel",event => { if (event.pointerId === drag?.pointer) finish(false); },listen);
        window.addEventListener("keydown",event => {
            if (event.key !== "Escape" || !drag) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            finish(false);
        },listen);
        window.addEventListener("blur",() => finish(false),listen);
        return () => {
            finish(false);
            controller.abort();
            for (const canvas of cursors.keys()) setCursor(canvas,null);
        };
    }

    function mountTrackSizeSync(host, canvas, panel) {
        const fiberKey = Object.keys(host).find(key => key.startsWith("__reactFiber"));
        let store = null;
        for (let fiber = host[fiberKey]; fiber && !store; fiber = fiber.return) {
            const candidate = fiber.memoizedProps?.value?.store;
            if (candidate?.getState && candidate?.dispatch) store = candidate;
        }
        if (!store) return () => {};

        const status = document.createElement("span");
        status.className = "cvat-track-size-status";
        status.setAttribute("role","status");
        Object.assign(status.style,{color:"#bcf0ff",font:"600 11px/16px system-ui, sans-serif",padding:"2px 4px"});
        status.hidden = true;
        panel.querySelector(".cvat-lidar-controls-row").append(status);

        const current = () => store.getState().annotation;
        const latest = new Map();
        let queue = Promise.resolve(), timer = 0, restoreSave = () => {}, saveSession = null, disposed = false;
        const dimensions = points => points?.slice(6,9);
        const valid = size => size?.length === 3 && size.every(value => Number.isFinite(value) && value > 0);
        const equal = (a,b) => valid(a) && valid(b) && a.every((value,i) => Math.abs(value-b[i]) < 1e-6);

        function report(message, temporary = false) {
            if (disposed) return;
            clearTimeout(timer);
            status.textContent = message;
            status.hidden = false;
            if (temporary) timer = setTimeout(() => { status.hidden = true; },5000);
        }

        function waitBeforeSave(job) {
            if (saveSession === job) return;
            restoreSave();
            const original = job.annotations.save;
            async function save(...args) {
                let pending;
                do {
                    pending = queue;
                    await pending;
                } while (pending !== queue);
                return original.apply(this,args);
            }
            job.annotations.save = save;
            saveSession = job;
            restoreSave = () => {
                if (job.annotations.save === save) job.annotations.save = original;
            };
        }

        function canEdit(state) {
            return state?.objectType === "track" && state.shapeType === "cuboid" && !state.lock && !state.isGroundTruth;
        }

        async function synchronize(request) {
            const {job,state,trackId,labelId,serverId,sourceFrame,size,key} = request;
            const stillLatest = () => latest.get(key) === request;
            const isLatest = () => !disposed && stillLatest() && current()?.job?.instance === job;
            const sameTrack = candidate => candidate.clientID === trackId && candidate.label?.id === labelId &&
                (serverId == null || candidate.serverID === serverId);
            const find = async frame => (await job.annotations.get(frame,true,[])).find(sameTrack);
            if (!isLatest()) return;
            const serialized = await state.export();
            if (!Array.isArray(serialized?.shapes) || serialized.label_id !== labelId ||
                (serialized.clientID != null && serialized.clientID !== trackId)) return;
            const candidates = serialized.shapes.filter(shape => shape.type === "cuboid" && shape.frame !== sourceFrame &&
                Number.isInteger(shape.frame) && valid(dimensions(shape.points)) && !equal(dimensions(shape.points),size));
            if (!isLatest()) return;
            if (!candidates.length) {
                status.hidden = true;
                return;
            }
            // The edit on the source frame goes through CVAT's normal listener.
            const source = await find(sourceFrame);
            if (!isLatest() || !canEdit(source) || !equal(dimensions(source.points),size)) {
                if (isLatest()) status.hidden = true;
                return;
            }

            report("Đang đồng bộ kích thước track…");
            const saved = [];
            try {
                for (const {frame} of candidates) {
                    if (!stillLatest()) break;
                    const target = await find(frame);
                    if (!stillLatest()) break;
                    const points = target?.points;
                    if (!canEdit(target) || !target.keyframe || !valid(dimensions(points)) || equal(dimensions(points),size)) continue;
                    target.points = [...points.slice(0,6), ...size, ...points.slice(9)];
                    const result = await target.save();
                    if (!equal(dimensions(result?.points),size)) throw new Error("CVAT did not accept a keyframe resize");
                    saved.push({target,points});
                }
            } catch (error) {
                if (stillLatest()) {
                    for (const {target,points} of saved.reverse()) {
                        const fresh = await find(target.frame);
                        if (!canEdit(fresh) || !equal(dimensions(fresh.points),size)) continue;
                        fresh.points = [...fresh.points.slice(0,6), ...dimensions(points), ...fresh.points.slice(9)];
                        await fresh.save();
                    }
                }
                throw error;
            }
            if (!isLatest()) return;
            const frame = current().player?.frame?.number;
            if (!Number.isInteger(frame)) return;
            const [onScreen,history] = await Promise.all([find(frame),job.actions.get()]);
            if (!isLatest()) return;
            if (current().player?.frame?.number === frame) {
                store.dispatch({type:"UPDATE_ANNOTATIONS_SUCCESS",payload:{states:onScreen ? [onScreen] : [],history}});
            }
            report("Đã đồng bộ " + saved.length + " keyframe",true);
        }

        function onEdited(event) {
            const {state,points} = event.detail || {};
            const annotation = current();
            const job = annotation?.job?.instance;
            if (!canEdit(state) || !Number.isInteger(state.clientID) || !Number.isInteger(state.label?.id) ||
                typeof state.export !== "function" || !job?.annotations?.get || !job.annotations.save ||
                annotation.workspace === "review") return;
            const size = dimensions(points), previous = dimensions(state.points);
            if (!valid(size) || !valid(previous) || equal(size,previous)) return;

            waitBeforeSave(job);
            const key = state.clientID + ":" + state.label.id;
            const request = {
                job,state,key,size,trackId:state.clientID,labelId:state.label.id,serverId:state.serverID,sourceFrame:state.frame,
            };
            latest.set(key,request);
            queue = queue.then(() => synchronize(request)).catch(error => {
                if (latest.get(key) === request) report("Đồng bộ kích thước chưa hoàn tất",true);
                console.warn("CVAT 3D Tools size sync:",error);
            }).finally(() => {
                if (latest.get(key) === request) latest.delete(key);
            });
        }

        canvas.addEventListener("canvas.edited",onEdited,true);
        return () => {
            disposed = true;
            canvas.removeEventListener("canvas.edited",onEdited,true);
            queue.then(restoreSave);
            clearTimeout(timer);
            status.remove();
        };
    }

    function mountGroundSnap(view, groundHeight) {
        const canvas = view.views.perspective.renderer.domElement;

        function snapNewCuboid(event) {
            const state = event.detail?.state;
            if (state?.shapeType !== "cuboid" || state.label) return;
            const ground = groundHeight();
            const points = state.points;
            if (ground === undefined || !(points?.[8] > 0) || !Number.isFinite(points[8])) return;
            points[2] = ground + points[8] / 2;
        }

        const originalRayCaster = view.renderRayCaster;
        function renderRayCaster(...args) {
            originalRayCaster.apply(this, args);
            const draw = view.model?.data?.drawData;
            if (!draw?.enabled || draw.initialState || Number.isInteger(draw.redraw)) return;
            const draft = view.cube?.perspective;
            const ground = groundHeight();
            if (draft?.name === "drawTemplate" && ground !== undefined) {
                draft.position.z = ground + draft.scale.z / 2;
            }
        }

        canvas.addEventListener("canvas.drawn", snapNewCuboid, true);
        if (typeof originalRayCaster === "function") view.renderRayCaster = renderRayCaster;
        return () => {
            canvas.removeEventListener("canvas.drawn", snapNewCuboid, true);
            if (view.renderRayCaster === renderRayCaster) view.renderRayCaster = originalRayCaster;
        };
    }

    function attach(host, toolbar, view) {
        const world = view.views.perspective;
        const topScene = view.views.top?.scene;
        const controls = makePanel(toolbar);
        const layoutWatch = new ResizeObserver(() => {
            if (!toolbar.querySelector(".cvat-vf-camera-layers")) window.dispatchEvent(new Event("resize"));
        });
        layoutWatch.observe(toolbar);
        let data = null;
        let fittingTask = null;
        let useGrid = sessionStorage.getItem(gridPreference) !== "off";
        let useColors = sessionStorage.getItem(colorPreference) !== "off";
        let palette = savedPalette();
        let gridSpacing = savedGridSpacing();
        const groundOffsetKey = groundOffsetPreference + jobRoute();
        let groundOffset = savedGroundOffset(groundOffsetKey);
        let displayUpdate = 0;
        let disposed = false;

        function releaseGrid() {
            if (!data?.grid) return;
            world.scene.remove(data.grid);
            if (data.topGrid) topScene.remove(data.topGrid);
            for (const grid of [data.grid, data.topGrid]) {
                grid?.traverse(line => {
                    line.geometry.dispose();
                    line.material.dispose();
                });
            }
            data.grid = null;
            data.topGrid = null;
        }

        function restorePoints() {
            if (!data) return;
            const {points,source,original,attribute,materials,sharedDetailMaterial,detailClouds} = data;
            if (points.geometry.getAttribute("color") === attribute) {
                if (source) {
                    source.array.set(original);
                    source.needsUpdate = true;
                } else {
                    points.geometry.deleteAttribute("color");
                }
            }
            for (const [material,originalMaterial] of materials) {
                material.size = originalMaterial.size;
                if (material.vertexColors !== originalMaterial.vertexColors) {
                    material.vertexColors = originalMaterial.vertexColors;
                    material.needsUpdate = true;
                }
            }
            for (const cloud of detailClouds) {
                if (cloud.material === sharedDetailMaterial) cloud.material = points.material;
            }
            sharedDetailMaterial?.dispose();
        }

        function scheduleDisplay() {
            if (!disposed && !displayUpdate) displayUpdate = requestAnimationFrame(() => {
                displayUpdate = 0;
                update();
            });
        }
        function adjustSpacing() {
            gridSpacing = Number(controls.spacing.value);
            useGrid = true;
            sessionStorage.setItem(gridPreference, "on");
            scheduleDisplay();
        }
        controls.spacing.addEventListener("input", adjustSpacing);
        controls.spacing.addEventListener("change", () => {
            adjustSpacing();
            localStorage.setItem(gridSpacingPreference, String(gridSpacing));
        });
        function adjustGround(offset) {
            groundOffset = offset;
            useGrid = true;
            sessionStorage.setItem(gridPreference,"on");
            scheduleDisplay();
        }
        controls.groundHeight.addEventListener("input",() => adjustGround(Number(controls.groundHeight.value)));
        controls.groundHeight.addEventListener("change",() => {
            adjustGround(Number(controls.groundHeight.value));
            localStorage.setItem(groundOffsetKey,String(groundOffset));
        });
        controls.groundReset.addEventListener("click",() => {
            localStorage.removeItem(groundOffsetKey);
            adjustGround(0);
        });
        function pickColors() {
            palette = {low:controls.low.value, high:controls.high.value};
            useColors = true;
            sessionStorage.setItem(colorPreference, "on");
            scheduleDisplay();
        }
        for (const input of [controls.low, controls.high]) {
            input.addEventListener("input", pickColors);
            input.addEventListener("change", () => {
                pickColors();
                localStorage.setItem(palettePreference, JSON.stringify(palette));
            });
        }
        controls.reset.addEventListener("click", () => {
            localStorage.removeItem(palettePreference);
            palette = null;
            update();
        });
        refreshActiveDisplay = key => {
            if (key === palettePreference) palette = savedPalette();
            if (key === gridSpacingPreference) gridSpacing = savedGridSpacing();
            if (key === groundOffsetKey) groundOffset = savedGroundOffset(groundOffsetKey);
            scheduleDisplay();
        };
        controls.grid.addEventListener("click", () => {
            useGrid = !useGrid;
            sessionStorage.setItem(gridPreference, useGrid ? "on" : "off");
            update();
        });
        controls.color.addEventListener("click", () => {
            useColors = !useColors;
            sessionStorage.setItem(colorPreference, useColors ? "on" : "off");
            update();
        });

        function update() {
            const task = jobRoute();
            if (disposed || !host.isConnected || !task) return;
            const points = world.scene.children.find(object => object.isPoints);
            const axes = world.scene.children.find(object => object.type === "AxesHelper");
            const ready = !!(points?.geometry.getAttribute("position")?.count && axes);
            controls.grid.disabled = !ready;
            controls.spacing.disabled = !ready;
            controls.groundHeight.disabled = !ready;
            controls.color.disabled = !ready;
            if (!ready) return;
            if (data?.points !== points) {
                const frame = fitGeometry(points,vinFastFrame());
                if (!frame) return;
                releaseGrid();
                restorePoints();
                const source = points.geometry.getAttribute("color");
                const Position = points.geometry.getAttribute("position").constructor;
                const original = source ? new Float32Array(source.array) : null;
                const attribute = source || new Position(
                    new Float32Array(points.geometry.getAttribute("position").array.length), 3,
                );
                const materials = new Map();
                const detailClouds = [];
                let sharedDetailMaterial = null;
                for (const [name,{scene}] of Object.entries(view.views)) {
                    const cloud = scene.children.find(object => object.isPoints && object.geometry === points.geometry);
                    if (!cloud) continue;
                    const detail = name === "top" || name === "side" || name === "front";
                    if (detail && cloud.material === points.material) {
                        sharedDetailMaterial ??= points.material.clone();
                        cloud.material = sharedDetailMaterial;
                        detailClouds.push(cloud);
                    }
                    const material = cloud.material;
                    if (!materials.has(material)) {
                        materials.set(material,{size:material.size,vertexColors:material.vertexColors});
                    }
                    if (detail) material.size = detailPointSize;
                }
                const plane = view.views.top?.scene.children.find(object => object.isMesh);
                points.material.size = frame.step * .043;
                data = {
                    points, frame, plane, source, original, attribute, materials, sharedDetailMaterial, detailClouds,
                    previousColor:null, paletteKey:null,
                };
            }
            if (data.gridSpacing !== gridSpacing) {
                releaseGrid();
                data.grid = makeGrid(axes, data.plane, data.frame, gridSpacing);
                data.gridSpacing = gridSpacing;
                world.scene.add(data.grid);
                if (topScene) {
                    const frame = data.frame;
                    const topStep = frame.vf ? 1 : frame.step / 4;
                    data.topGrid = makeGrid(axes, null, { ...frame, step:topStep }, gridSpacing);
                    data.topGrid.name = "cvat-lidar-ground-top";
                    data.topGrid.traverse(line => {
                        line.material.depthTest = false;
                        line.material.opacity *= .70;
                    });
                    topScene.add(data.topGrid);
                }
            }

            const {frame, grid, source, original, attribute, materials} = data;
            if (fittingTask !== task) {
                const t = frame.half, x = frame.centerX, y = frame.centerY, z = frame.ground;
                world.controls.setLookAt(x + .30 * t, y + 1.10 * t, z + 1.78 * t, x, y - .04 * t, z, false);
                fittingTask = task;
            }
            grid.visible = useGrid;
            grid.position.z = groundOffset;
            if (data.topGrid) {
                data.topGrid.visible = useGrid;
                data.topGrid.position.z = groundOffset;
            }
            const paletteKey = palette ? palette.low + palette.high : "standard";
            if (useColors && data.paletteKey !== paletteKey) {
                attribute.array.set(makePointColors(points, original, frame, palette));
                attribute.needsUpdate = true;
                data.paletteKey = paletteKey;
            }
            if (data.previousColor !== useColors) {
                if (useColors) {
                    points.geometry.setAttribute("color", attribute);
                } else if (source && data.paletteKey) {
                    source.array.set(original);
                    source.needsUpdate = true;
                } else if (!source) {
                    points.geometry.deleteAttribute("color");
                }
                if (!useColors) data.paletteKey = null;
                for (const [material, originalSetting] of materials) {
                    const vertexColors = useColors || originalSetting.vertexColors;
                    if (material.vertexColors !== vertexColors) {
                        material.vertexColors = vertexColors;
                        material.needsUpdate = true;
                    }
                }
                data.previousColor = useColors;
            }
            const unit = frame.vf ? " m" : "";
            const smallStep = number.format(frame.step * gridSpacing / 2) + unit;
            const mainStep = number.format(frame.step * gridSpacing) + unit;
            controls.grid.textContent = `Lưới · ${smallStep}`;
            controls.grid.setAttribute("aria-label", `Lưới mặt đất · ${smallStep}`);
            controls.grid.title = `Vạch chính ${mainStep} · Vạch phụ ${smallStep} · Bật hoặc tắt mặt đất ở Side, Front và Top`;
            if (Number(controls.spacing.value) !== gridSpacing) controls.spacing.value = String(gridSpacing);
            controls.spacing.setAttribute("aria-valuetext", smallStep);
            const adjustment = offsetNumber.format(groundOffset) + " m";
            if (controls.groundHeight.value !== String(groundOffset)) controls.groundHeight.value = String(groundOffset);
            if (controls.groundValue.textContent !== adjustment) controls.groundValue.textContent = adjustment;
            controls.groundHeight.setAttribute("aria-valuetext",adjustment);
            controls.groundReset.hidden = !groundOffset;
            controls.panel.dataset.gridSpacing = String(frame.step * gridSpacing / 2);
            controls.panel.dataset.majorGridLines = String(grid.userData.majorLines);
            controls.panel.dataset.minorGridLines = String(grid.userData.minorLines);
            controls.panel.dataset.gridStyle = grid.isMesh ? "strips" : "lines";
            controls.grid.setAttribute("aria-pressed", String(useGrid));
            controls.color.setAttribute("aria-pressed", String(useColors));
            controls.grid.style.opacity = useGrid ? "1" : ".65";
            controls.color.style.opacity = useColors ? "1" : ".65";
            controls.legend.hidden = !useColors;
            controls.legend.style.display = useColors ? "flex" : "none";
            const endpoints = palette || defaultEndpoints;
            if (controls.low.value !== endpoints.low) controls.low.value = endpoints.low;
            if (controls.high.value !== endpoints.high) controls.high.value = endpoints.high;
            controls.bar.style.background = palette ?
                `linear-gradient(90deg,${palette.low},${palette.high})` :
                "linear-gradient(90deg,#5085ef,#25d9e9,#a78bff,#ffbd69)";
            controls.legend.title = palette ? "Màu đã chọn cho điểm thấp và điểm cao" :
                "Xanh lam: mặt đường · Xanh ngọc: thấp · Tím: trung bình · Hổ phách: cao";
            controls.panel.dataset.colorMode = palette ? "custom" : "default";
            controls.panel.dataset.geometry = String(points.geometry.id);
            controls.panel.dataset.ground = (frame.ground + groundOffset).toFixed(3);
            controls.panel.dataset.points = String(points.geometry.getAttribute("position").count);
            view.render();
        }

        function currentGround() {
            if (data && data.points === world.scene.children[0]) return data.frame.ground + groundOffset;
            return undefined;
        }

        const releaseTrackSizeSync = mountTrackSizeSync(host,world.renderer.domElement,controls.panel);
        const releaseEdgeResize = mountEdgeResize(view);
        const releaseSnap = mountGroundSnap(view, currentGround);
        const groundGuides = ["side", "front"].flatMap(key => {
            const renderView = view.views[key];
            if (!renderView?.camera?.isOrthographicCamera || !renderView.renderer?.domElement) return [];
            return [mountGroundGuide(renderView, scene => (
                data?.grid?.visible && scene.children[0]?.geometry === data.points.geometry ?
                    data.frame.ground + data.grid.position.z : undefined
            ))];
        });

        world.renderer.domElement.addEventListener("canvas.setup",scheduleDisplay);
        update();
        return {panel:controls.panel,dispose() {
            disposed = true;
            cancelAnimationFrame(displayUpdate);
            world.renderer.domElement.removeEventListener("canvas.setup",scheduleDisplay);
            refreshActiveDisplay = () => {};
            releaseTrackSizeSync();
            releaseEdgeResize();
            releaseSnap();
            groundGuides.forEach(remove => remove());
            releaseGrid();
            restorePoints();
            layoutWatch.disconnect();
            controls.panel.remove();
            toolbar.classList.remove("cvat-3d-tools-header");
            if (toolbar.isConnected && !toolbar.querySelector(".cvat-vf-camera-layers")) {
                window.dispatchEvent(new Event("resize"));
            }
            if (host.isConnected && world.scene.children.length) view.render();
        }};
    }

    function activate() {
        const task = jobRoute();
        const host = task ? document.querySelector(".cvat-canvas3d-perspective") : null;
        const toolbar = host && document.querySelector(".cvat-annotation-header");
        const view = toolbar && viewFrom(host);
        if (active && active.task === task && active.host === host && active.toolbar === toolbar && active.view === view && active.panel.isConnected) return;
        if (active) { active.dispose(); active = null; }
        if (!view || toolbar.querySelector(".cvat-lidar-display-control")) return;
        active = {task,host,toolbar,view,...attach(host,toolbar,view)};
    }

    function onStorage(event) {
        if (event.key === palettePreference || event.key === gridSpacingPreference || event.key?.startsWith(groundOffsetPreference)) {
            refreshActiveDisplay(event.key);
        }
    }
    window.addEventListener("storage",onStorage);
    let scheduled = 0;
    const observer = new MutationObserver(() => {
        if (!scheduled) scheduled = requestAnimationFrame(() => { scheduled = 0; activate(); });
    });
    observer.observe(document.documentElement,{childList:true,subtree:true});
    globalThis[stopKey] = () => {
        observer.disconnect();
        cancelAnimationFrame(scheduled);
        window.removeEventListener("storage",onStorage);
        if (active) active.dispose();
        active = null;
        delete globalThis[stopKey];
    };
    activate();
})();
