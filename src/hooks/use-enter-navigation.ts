import { useEffect } from 'react';

export const useEnterNavigation = (containerRef: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Allow default behavior for buttons (clicking them) or textareas (new line) unless it's Enter on a button
      // Actually, Enter on a button usually triggers onClick, which is what we want.
      // But we prevent Default for Inputs to avoid Form Submit.
      
      const target = e.target as HTMLElement;
      
      // If it's not Enter, or if shift is held (handle separately if needed, but here we just ignore), return
      // We also ignore if the target is NOT an input/select/textarea
      if (e.key !== 'Enter') return;

      // Allow Enter on Buttons to perform their action (Click)
      if (target.tagName === 'BUTTON') return;

      // Allow Enter in Textarea to create new line (optional: or move next if desired, standard is new line)
      if (target.tagName === 'TEXTAREA') return;

      e.preventDefault();

      // Find all focusable elements
      // We use a comprehensive selector for inputs that should be navigated
      // Exclude tabindex="-1" to allow manual skipping
      const selector = 'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])';
      
      const inputs = containerRef.current?.querySelectorAll(selector);
      
      if (!inputs) return;

      const inputArray = Array.from(inputs) as HTMLElement[];
      const currentIndex = inputArray.indexOf(target);

      // Move to next
      if (currentIndex > -1 && currentIndex < inputArray.length - 1) {
        // Find next valid element (sometimes querySelectorAll picks up things we visually consider hidden/irrelevant)
        // For now, simple index + 1
        const nextElement = inputArray[currentIndex + 1];
        nextElement.focus();
        
        // If it's an input/text, select the content for easier replacement
        if (nextElement.tagName === 'INPUT') {
            (nextElement as HTMLInputElement).select();
        }
      }
    };

    const el = containerRef.current;
    if (el) {
        el.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
        if (el) {
            el.removeEventListener('keydown', handleKeyDown);
        }
    };
  }, [containerRef]);
};
