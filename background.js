"use strict";

const sites = [
    {
        "protocol": "https:",
        "hosts": [
            "app.cvat.ai"
        ],
        "id": "cvat-3d-tools"
    },
    {
        "protocol": "https:",
        "hosts": [
            "cvat.edufun.ai"
        ],
        "id": "cvat-3d-tools-edufun"
    },
    {
        "protocol": "http:",
        "hosts": [
            "localhost",
            "127.0.0.1"
        ],
        "id": "cvat-3d-tools-local"
    }
];
const files = ["lidar.js","camera.js"];
let queue = Promise.resolve();

async function updateBadge(tabs, enabled) {
    await Promise.allSettled(tabs.map(({id}) => chrome.action.setBadgeText({tabId:id,text:enabled ? "ON" : ""})));
}

async function toggle(site, enabled, registered) {
    const matches = site.hosts.map(host => site.protocol+"//"+host+"/*");
    if (enabled && !registered) {
        await chrome.scripting.registerContentScripts([{
            id:site.id,matches,js:files,world:"MAIN",runAt:"document_idle",
        }]);
    } else if (!enabled && registered) {
        await chrome.scripting.unregisterContentScripts({ids:[site.id]});
    }
    const tabs = await chrome.tabs.query({url:matches});
    const results = await Promise.allSettled(tabs.map(tab => {
        const options = {target:{tabId:tab.id},world:"MAIN"};
        return enabled ? chrome.scripting.executeScript({...options,files}) :
            chrome.scripting.executeScript({...options,func:() => {
                try { globalThis[Symbol.for("cvat-3d-tools.camera.stop")]?.(); }
                finally { globalThis[Symbol.for("cvat-3d-tools.lidar.stop")]?.(); }
            }});
    }));
    await updateBadge(tabs,enabled);
    return {enabled,pending:results.some(result => result.status === "rejected")};
}

chrome.runtime.onInstalled.addListener(() => {
    chrome.action.setBadgeText({text:""});
    chrome.action.setBadgeBackgroundColor({color:"#176c62"});
});

chrome.runtime.onMessage.addListener((message,sender,respond) => {
    if (sender.url !== chrome.runtime.getURL("popup.html") || !["get","set"].includes(message?.type)) return false;
    const work = async () => {
        const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
        const address = tab?.url ? new URL(tab.url) : null;
        const site = address && sites.find(({protocol,hosts}) => address.protocol === protocol && hosts.includes(address.hostname));
        if (!site) return {supported:false,enabled:false};
        const [registered] = await chrome.scripting.getRegisteredContentScripts({ids:[site.id]});
        if (message.type === "set" && typeof message.enabled === "boolean") {
            return {supported:true,host:address.host,...await toggle(site,message.enabled,Boolean(registered))};
        }
        const enabled = Boolean(registered);
        await updateBadge([tab],enabled);
        return {supported:true,host:address.host,enabled};
    };
    const result = queue.then(work);
    queue = result.catch(() => {});
    result.then(respond,error => respond({error:error.message}));
    return true;
});
