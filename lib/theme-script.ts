// 在页面渲染前按 localStorage 里的主题设置 <html data-theme>，避免先闪一下系统主题。
// key 要和 components/theme/theme.ts 保持一致。
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
