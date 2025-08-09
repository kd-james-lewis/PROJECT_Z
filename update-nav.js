const fs = require('fs');
const path = require('path');

// List of HTML files to update
const htmlFiles = [
    'index.html',
    'landingP/about.html',
    'landingP/how-it-works.html',
    'landingP/travellers.html',
    'landingP/contact.html',
    'landingP/privacy.html',
    'landingP/terms.html',
    'landingP/login.html'
];

// The pattern to search for and replace
const searchPattern = /<li class="nav-item">\s*<a class="nav-link" href="([^"]*contact[^"]*)">[^<]*<\/a>\s*<\/li>\s*<\/ul>\s*<\/div>\s*<a class="navbar-cta" href="([^"]*)">([^<]*)<\/a>/gms;

const replacement = `                    <li class="nav-item">
                        <a class="nav-link" href="$1">Contact</a>
                    </li>
                    <li class="nav-item d-lg-none d-block">
                        <a class="nav-link nav-cta-mobile" href="$2">
                            <i class="fas fa-arrow-right me-2"></i>$3
                        </a>
                    </li>
                </ul>
                <div class="d-none d-lg-block">
                    <a class="navbar-cta" href="$2">$3</a>
                </div>`;

// Process each HTML file
htmlFiles.forEach(filePath => {
    const fullPath = path.join(__dirname, filePath);
    
    // Check if file exists
    if (fs.existsSync(fullPath)) {
        try {
            // Read the file
            let content = fs.readFileSync(fullPath, 'utf8');
            
            // Check if the file already has the updated navigation
            if (content.includes('nav-cta-mobile')) {
                console.log(`Skipping already updated: ${filePath}`);
                return;
            }
            
            // Make the replacement
            const updatedContent = content.replace(searchPattern, replacement);
            
            // Write the updated content back to the file
            fs.writeFileSync(fullPath, updatedContent, 'utf8');
            console.log(`Updated: ${filePath}`);
        } catch (error) {
            console.error(`Error processing ${filePath}:`, error.message);
        }
    } else {
        console.log(`File not found: ${filePath}`);
    }
});

console.log('Navigation update complete!');
