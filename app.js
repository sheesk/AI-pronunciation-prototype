document.addEventListener("DOMContentLoaded", function () {
    
    // ==========================================
    // 1. GLOBAL STATE ROUTING ENGINE
    // ==========================================
    function navigateTo(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // Attach Event Listeners to Navigational Triggers
    document.getElementById('btn-login').addEventListener('click', () => navigateTo('screen-onboarding'));
    document.getElementById('back-to-login').addEventListener('click', () => navigateTo('screen-login'));
    document.getElementById('btn-onboarding-next').addEventListener('click', () => navigateTo('screen-goals'));
    document.getElementById('back-to-onboarding').addEventListener('click', () => navigateTo('screen-onboarding'));
    document.getElementById('btn-goals-next').addEventListener('click', () => navigateTo('screen-avatar'));
    document.getElementById('back-to-goals').addEventListener('click', () => navigateTo('screen-goals'));

    // ==========================================
    // 2. HEURISTIC: ERROR PREVENTION (VALIDATOR)
    // ==========================================
    const emailInput = document.getElementById('login-email');
    const errorMsg = document.getElementById('email-error');
    const submitBtn = document.getElementById('btn-login');

    emailInput.addEventListener('input', function() {
        // Regex pattern to validate a standard email signature format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailInput.value.length === 0) {
            emailInput.classList.remove('invalid');
            errorMsg.style.display = 'none';
            submitBtn.disabled = true;
        } else if (!emailRegex.test(emailInput.value)) {
            emailInput.classList.add('invalid');
            errorMsg.style.display = 'block';
            submitBtn.disabled = true;
        } else {
            emailInput.classList.remove('invalid');
            errorMsg.style.display = 'none';
            submitBtn.disabled = false;
        }
    });

    // ==========================================
    // 3. HEURISTIC: RECOGNITION VIA INTERACTIVE PILLS
    // ==========================================
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
    });

    // ==========================================
    // 4. HEURISTIC: AESTHETIC & MINIMALIST GOAL SELECTION
    // ==========================================
    const goalCards = document.querySelectorAll('.goal-card');
    goalCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selection state from siblings in the parent scope
            goalCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // ==========================================
    // 5. HEURISTIC: VISIBILITY OF SYSTEM STATUS (AI SIMULATION)
    // ==========================================
    const micControl = document.getElementById('mic-control');
    const resetBtn = document.getElementById('reset-avatar');

    micControl.addEventListener('click', function() {
        const container = document.getElementById('avatar-module');
        const statusPill = document.getElementById('status-pill');
        const subtitleText = document.getElementById('subtitle-text');
        const feedbackPanel = document.getElementById('feedback-panel');
        const correctionOutput = document.getElementById('correction-output');
        const micInstruction = document.getElementById('mic-instruction');

        // State Loop Phase 1: Interactive Active Audio Capture Triggered
        container.className = "avatar-container listening";
        statusPill.innerText = "Listening...";
        subtitleText.innerHTML = "<em>Analyzing sound waves... Say: 'Artificial Intelligence'</em>";
        this.classList.add('active');
        micInstruction.innerText = "Recording Line...";

        // State Loop Phase 2: Switch to Data Processing State after 2.2 seconds
        setTimeout(() => {
            container.className = "avatar-container processing";
            statusPill.innerText = "Processing Voice Data...";
            subtitleText.innerHTML = "<strong>Computing acoustic phonemes matching vectors...</strong>";
            this.classList.remove('active');
            micInstruction.innerText = "Analyzing Map...";
            
            // State Loop Phase 3: Deliver Final Diagnostics Evaluation after 1.8 seconds
            setTimeout(() => {
                container.className = "avatar-container";
                statusPill.style.background = "#D1FAE5";
                statusPill.style.color = "#10B981"; // Success secondary tone
                statusPill.innerText = "Evaluation Completed";
                
                subtitleText.innerHTML = "“Your sentence flow rate looks solid! Watch your hard consonant sound structures.”";
                
                // Expose diagnostics correction details dynamically
                feedbackPanel.style.display = "block";
                correctionOutput.innerHTML = `
                    <span class="correct">Arti•fi•cial</span> 
                    <span class="wrong">In•tel•i•gance</span> 
                    <span class="correct">→ In•tel•li•gence</span>
                    <p style="font-size:12px; font-weight:normal; color:#6B7280; margin-top:6px;">
                        <strong>Tip:</strong> Accent emphasis was placed incorrectly on the secondary vowel layer.
                    </p>
                `;
                micInstruction.innerText = "Tap Mic to Retry";
            }, 1800);

        }, 2200);
    });

    // Reset Routine to bring the interface back to state 0
    resetBtn.addEventListener('click', function() {
        document.getElementById('avatar-module').className = "avatar-container";
        const statusPill = document.getElementById('status-pill');
        statusPill.innerText = "Ready to Chat";
        statusPill.style.background = "#E2E8F0";
        statusPill.style.color = "#1F2937";
        document.getElementById('subtitle-text').innerHTML = `"Hi there! Tap the mic button and say: **'Artificial Intelligence'**"`;
        document.getElementById('feedback-panel').style.display = "none";
        document.getElementById('mic-instruction').innerText = "Tap Mic to Speak";
        micControl.classList.remove('active');
    });

});