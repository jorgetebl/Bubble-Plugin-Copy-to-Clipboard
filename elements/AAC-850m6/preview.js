function(instance, properties) {
    const container = document.createElement('div');
    container.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${properties.button_color || '#3b82f6'};
        color: ${properties.text_color || '#ffffff'};
        border-radius: 6px;
        font-weight: 500;
        gap: 8px;
    `;

    const copyIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

    container.innerHTML = `${copyIcon} ${properties.button_text || 'Copy'}`;
    instance.canvas.append(container);
}


