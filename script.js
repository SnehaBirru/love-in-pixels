/**
 * ============================================
 * CONTENT CONFIGURATION
 * ============================================
 * 
 * OPTION 1: Edit the HTML directly (see index.html)
 * 
 * OPTION 2: Use the letterConfig object below to dynamically populate content
 * Uncomment the code at the bottom of this file to use this method
 * 
 * Replace the placeholder values with your own content:
 */

const letterConfig = {
    greeting: "Dear Kuttybaby,",
    paragraphs: [
        "I wish I could give you a physical letter this year, something you could tangibly hold onto, but for now this digital one will have to do.",
        "I love you so much and I’m endlessly grateful that life brought you to me. You are my everything. My biggest supporter, my toughest coach, and my cutest baby. You’ve shown me what it actually means to live, not just exist. ",
        "You gave me my desire back. Desire for life. Desire for the future. Desire for love, growth, and possibility. You care about me in a way that is real. You tell me the truth even when it is hard. You push me to be better whether I like it or not. You give me strength in a way no one else ever has.",
        "You are so incredibly smart, and I love watching the way your brain works. I love how you think, how you analyze things, and how you see the world. Being with you makes me want to think bigger, work harder, and become better. ",
        "You make my heart flutter and srilalitha throb. You are so fine and you somehow manage to be both comforting and dangerously attractive at the same time. I still get butterflies every time I think about you.",
        "You deserve everything in this world and everything you are working toward. I know you will get there. I have never doubted that for a second. "
    ],
    signature: "nom nom nom,\nSneha",
    photos: []
};

// Animation state management
let isOpen = false;
let isAnimating = false;

// DOM elements
const envelope = document.getElementById('envelope');
const envelopeFlap = document.getElementById('envelopeFlap');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const heartSticker = document.getElementById('heartSticker');
const letterContainer = document.getElementById('letterContainer');
const letter = document.getElementById('letter');
const letterContent = document.getElementById('letterContent');
const closeBtn = document.getElementById('closeBtn');

/**
 * Opens the letter with animation sequence:
 * 1. Envelope flap opens
 * 2. Letter slides up and unfolds
 * 3. Content fades in
 */
function openLetter() {
    if (isOpen || isAnimating) return;
    
    isAnimating = true;
    
    // Step 1: Open envelope flap and hide heart sticker
    envelopeFlap.classList.add('open');
    heartSticker.classList.add('hidden');
    
    // Step 2: Hide envelope wrapper after flap opens
    setTimeout(() => {
        envelopeWrapper.classList.add('hidden');
        
        // Step 3: After envelope disappears, show letter sliding up
        setTimeout(() => {
            letterContainer.classList.add('visible');
            letter.classList.add('folded');
            
            // Step 4: Unfold the letter
            setTimeout(() => {
                letter.classList.remove('folded');
                letter.classList.add('unfolding');
                
                // Step 5: After unfolding, show content
                setTimeout(() => {
                    letter.classList.remove('unfolding');
                    letter.classList.add('unfolded');
                    letterContent.classList.add('visible');
                    
                    isOpen = true;
                    isAnimating = false;
                }, 1200);
            }, 100);
        }, 300); // Small delay after envelope disappears
    }, 600); // Wait for flap to open
}

/**
 * Closes the letter and reverses the animation
 */
function closeLetter() {
    if (!isOpen || isAnimating) return;
    
    isAnimating = true;
    
    // Reset content visibility
    letterContent.classList.remove('visible');
    
    // Start folding animation (reverse of unfolding)
    letter.classList.remove('unfolded');
    letter.classList.add('folding');
    
    // After folding animation completes, hide letter container and show envelope
    setTimeout(() => {
        letter.classList.remove('folding');
        letter.classList.add('folded');
        letterContainer.classList.remove('visible');
        
        // Show envelope wrapper
        envelopeWrapper.classList.remove('hidden');
        
        // Close envelope flap and show heart sticker
        setTimeout(() => {
            envelopeFlap.classList.remove('open');
            heartSticker.classList.remove('hidden');
            isOpen = false;
            isAnimating = false;
            
            // Reset letter state for next open
            setTimeout(() => {
                letter.classList.remove('folded');
            }, 300);
        }, 100);
    }, 1200); // Wait for fold animation to complete
}

/**
 * Handles keyboard events for accessibility
 */
function handleKeyDown(event) {
    // Enter or Space to open/close
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (isOpen) {
            closeLetter();
        } else {
            openLetter();
        }
    }
    
    // Escape to close if open
    if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        closeLetter();
    }
}

// Event Listeners
envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', handleKeyDown);
closeBtn.addEventListener('click', closeLetter);
closeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeLetter();
    }
});

// Touch support for mobile
envelope.addEventListener('touchend', (e) => {
    e.preventDefault();
    openLetter();
});

// Prevent text selection during animations
document.addEventListener('selectstart', (e) => {
    if (isAnimating) {
        e.preventDefault();
    }
});

/**
 * ============================================
 * OPTIONAL: Dynamic Content Loading
 * ============================================
 * 
 * This function populates the letter content from the letterConfig object above
 * 
 * This is an alternative to editing the HTML directly
 */

function populateLetterContent() {
    const letterTextDiv = document.querySelector('.letter-text');
    const letterPhotosDiv = document.querySelector('.letter-photos');
    
    // Clear existing content
    if (letterTextDiv) {
        letterTextDiv.innerHTML = '';
        
        // Add greeting
        const greeting = document.createElement('p');
        greeting.className = 'greeting';
        greeting.textContent = letterConfig.greeting;
        letterTextDiv.appendChild(greeting);
        
        // Add paragraphs
        letterConfig.paragraphs.forEach(text => {
            const p = document.createElement('p');
            p.textContent = text;
            letterTextDiv.appendChild(p);
        });
        
        // Add signature
        const signature = document.createElement('p');
        signature.className = 'signature';
        signature.innerHTML = letterConfig.signature.replace(/\n/g, '<br>');
        letterTextDiv.appendChild(signature);
    }
    
    // Add photos only if photos div exists and there are photos to add
    if (letterPhotosDiv && letterConfig.photos && letterConfig.photos.length > 0) {
        letterPhotosDiv.innerHTML = '';
        letterConfig.photos.forEach(photo => {
            const wrapper = document.createElement('div');
            wrapper.className = 'photo-wrapper';
            const img = document.createElement('img');
            img.src = photo.src;
            img.alt = photo.alt;
            img.className = 'letter-photo';
            wrapper.appendChild(img);
            letterPhotosDiv.appendChild(wrapper);
        });
    }
}

// Use dynamic content loading from letterConfig:
document.addEventListener('DOMContentLoaded', populateLetterContent);
