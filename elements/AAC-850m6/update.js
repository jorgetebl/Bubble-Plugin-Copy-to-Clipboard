function(instance, properties, context) {
    if (!instance.data.button) return;

    const button = instance.data.button;

    // Store properties for use in click handler
    instance.data.textToCopy = properties.text_to_copy || '';
    instance.data.buttonText = properties.button_text || 'Copy';
    instance.data.successText = properties.success_text || 'Copied!';
    instance.data.feedbackDuration = properties.feedback_duration || 2000;
    instance.data.buttonColor = properties.button_color || '#3b82f6';
    instance.data.textColor = properties.text_color || '#ffffff';
    instance.data.successColor = properties.success_color || '#22c55e';

    // Update button appearance if not animating
    if (!instance.data.isAnimating) {
        button.style.backgroundColor = instance.data.buttonColor;
        button.style.color = instance.data.textColor;
        button.querySelector('.copy-text').textContent = instance.data.buttonText;
    }
}


