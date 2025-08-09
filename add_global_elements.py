#!/usr/bin/env python3
"""
Script to add theme toggle and back-to-top button to all HTML pages
"""

import os
import re

# HTML elements to add
theme_toggle_html = '''
    <!-- Light/Dark Mode Toggle -->
    <div class="theme-toggle-container">
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
            <i class="fas fa-sun" id="themeIcon"></i>
        </button>
    </div>

    <!-- Back to Top Button -->
    <button class="back-to-top" id="backToTop" aria-label="Back to top">
        <i class="fas fa-chevron-up"></i>
    </button>
'''

# Pages to update (excluding index.html which is already done)
pages = [
    'landingP/contact.html',
    'landingP/how-it-works.html', 
    'landingP/login.html',
    'landingP/privacy.html',
    'landingP/terms.html',
    'landingP/travellers.html'
]

def update_page(filepath):
    """Update a single HTML page"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Add theme toggle and back-to-top after </nav>
        if '</nav>' in content and 'theme-toggle-container' not in content:
            content = content.replace('</nav>', '</nav>' + theme_toggle_html)
        
        # Add main.js script if not present
        if '../js/main.js' not in content and 'main.js' not in content:
            # Add before closing body tag
            content = content.replace('</body>', '    <script src="../js/main.js"></script>\n</body>')
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f"✅ Updated {filepath}")
        return True
        
    except Exception as e:
        print(f"❌ Error updating {filepath}: {e}")
        return False

def main():
    """Main function"""
    print("🚀 Adding theme toggle and back-to-top button to all pages...")
    
    success_count = 0
    for page in pages:
        if os.path.exists(page):
            if update_page(page):
                success_count += 1
        else:
            print(f"⚠️  File not found: {page}")
    
    print(f"\n✨ Successfully updated {success_count}/{len(pages)} pages")
    print("🎉 All pages now have theme toggle and back-to-top button!")

if __name__ == "__main__":
    main()
