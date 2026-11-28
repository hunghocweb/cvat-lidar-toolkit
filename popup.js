"use strict";

const status = document.querySelector("#status");
const toggle = document.querySelector("#toggle");
let enabled = false;

async function update(message) {
    toggle.disabled = true;
    try {
        const result = await chrome.runtime.sendMessage(message);
        if (result.error) throw new Error(result.error);
        enabled = result.enabled;
        toggle.textContent = enabled ? "Tắt công cụ" : "Bật công cụ";
        toggle.setAttribute("aria-pressed",String(enabled));
        if (!result.supported) status.textContent = "Mở CVAT Online, CVAT Edufun hoặc CVAT Local để dùng công cụ."; 
        else if (result.pending) status.textContent = "Đã lưu trạng thái. Tải lại tab CVAT nếu thay đổi chưa hiện."; 
        else status.textContent = enabled ? "Đang bật trên " + result.host + ". Mở một job 3D để sử dụng." : "Đang tắt trên " + result.host + "."; 
        toggle.disabled = !result.supported;
    } catch (error) {
        status.textContent = "Chrome chưa áp dụng được. Mở lại popup và thử lại."; 
        console.warn(error.message);
    }
}

toggle.addEventListener("click",() => update({type:"set",enabled:!enabled}));
update({type:"get"});
