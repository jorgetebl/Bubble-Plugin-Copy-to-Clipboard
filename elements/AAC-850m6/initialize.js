function(instance, context) {
    if (!instance || !instance.canvas) {
        console.error('Copy to Clipboard: Invalid instance or canvas');
        return;
    }

    if (!instance.data) {
        instance.data = {};
    }

    // Create the copy button
    const container = document.createElement('div');
    container.className = 'copy-clipboard-container';
    container.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    const button = document.createElement('button');
    button.className = 'copy-clipboard-btn';
    button.style.cssText = `
        padding: 10px 20px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 500;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        height: 100%;
        justify-content: center;
    `;

    // Copy icon SVG
    const copyIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
    
    // Check icon SVG
    const checkIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    button.innerHTML = `<span class="copy-icon">${copyIcon}</span><span class="copy-text">Copy</span>`;

    container.appendChild(button);
    instance.canvas.append(container);

    instance.data.button = button;
    instance.data.copyIcon = copyIcon;
    instance.data.checkIcon = checkIcon;
    instance.data.isAnimating = false;

    // Click handler
    button.addEventListener('click', async function() {
        if (instance.data.isAnimating) return;

        const textToCopy = instance.data.textToCopy || '';
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            
            // Success state
            instance.data.isAnimating = true;
            button.querySelector('.copy-icon').innerHTML = instance.data.checkIcon;
            button.querySelector('.copy-text').textContent = instance.data.successText || 'Copied!';
            button.style.backgroundColor = instance.data.successColor || '#22c55e';
            
            instance.publishState('is_copied', true);
            instance.publishState('copied_text', textToCopy);
            instance.triggerEvent('on_copy_success');

            // Reset after duration
            setTimeout(() => {
                button.querySelector('.copy-icon').innerHTML = instance.data.copyIcon;
                button.querySelector('.copy-text').textContent = instance.data.buttonText || 'Copy';
                button.style.backgroundColor = instance.data.buttonColor || '#3b82f6';
                instance.publishState('is_copied', false);
                instance.data.isAnimating = false;
            }, instance.data.feedbackDuration || 2000);

        } catch (err) {
            console.error('Copy failed:', err);
            instance.triggerEvent('on_copy_error');
            
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = textToCopy;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            
            try {
                document.execCommand('copy');
                instance.publishState('is_copied', true);
                instance.publishState('copied_text', textToCopy);
                instance.triggerEvent('on_copy_success');
            } catch (e) {
                instance.triggerEvent('on_copy_error');
            }
            
            document.body.removeChild(textarea);
        }
    });
}


