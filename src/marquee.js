import gsap from 'gsap';

export class Marquee {
    constructor(rootElement) {
        this.marquee = rootElement;
        
        this.gap = parseFloat(getComputedStyle(this.marquee).gap) || 0;
        this.animation = null;

        this.updateDimensions();
        this.setup();
        this.animate();

        this.resizeObserver = new ResizeObserver(this.handleResize.bind(this));
        this.resizeObserver.observe(this.marquee);
    }

    updateDimensions() {
        this.marqueeInner = this.marquee.querySelector(".marquee_inner");
        this.marqueeInnerWidth = this.marqueeInner.offsetWidth;
        this.marqueeWidth = this.marquee.offsetWidth;
    }

    setup() {
        const existingClones = this.marquee.querySelectorAll(
            ".marquee_inner:not(:first-child)"
        );
        existingClones.forEach((clone) => clone.remove());

        // Calculate how many copies we need to fill the container plus on extra
        // To ensure smooth infinte scrolling
        const numCopies = Math.ceil(this.marqueeWidth / this.marqueeInnerWidth) + 1;

        // Clean up old wrapper if it exists
        if (this.wrapper) {
            this.wrapper.remove();
        }
        
        // Create a wrapper for all marquee inners
        this.wrapper = document.createElement('div');
        this.wrapper.style.display = 'flex';
        // This graps the gap we defined earlier 
        this.wrapper.style.gap = `${this.gap}px`;

        // Move the original marquee inner into the wrapper
        if (this.marqueeInner.parentNode !== this.wrapper) {
            this.marqueeInner.remove();
            this.wrapper.appendChild(this.marqueeInner);
        }

        // Add the necessary copies
        for (let i = 0; i < numCopies; i++) {
            const clone = this.marqueeInner.cloneNode(true);
            this.wrapper.appendChild(clone);
        }

        this.marquee.appendChild(this.wrapper);
    }

    animate() {
        // Calculate the total width of one item (including gap)
        const itemWidth = this.marqueeInnerWidth + this.gap;

        // Create the animation
        this.animation = gsap.to(this.wrapper, {
            x: -itemWidth,
            duration: 2,
            ease: "none",
            repeat: -1,
            onRepeat: () => {
                // Immediately reset position to start when animation repeats
                gsap.set(this.wrapper, { x: 0 });
            },
        });
    }

    handleResize() {
        // Update Dimensions
        this.updateDimensions();

        // Kill existing animation
        if (this.animation) {
            this.animation.kill();
        }

        // Rebuild the marquee
        this.setup();
        this.animate();
    }
}