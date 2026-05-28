const fs = require('fs');
const path = require('path');

const files = [
  'CommunityLayout.jsx',
  'CommunityGlobalNews.jsx',
  'CommunityBranch.jsx'
].map(f => path.join('/Users/kunaludhani/profile/community/src/public/pages/community', f));

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Backgrounds
    content = content.replace(/bg-neutral-50/g, 'bg-[#f7f9fc]');
    
    // Cards and Glassmorphism
    // Since 'bg-white' is used in many places, we replace it where it acts as a panel (usually with borders or shadows)
    content = content.replace(/bg-white border/g, 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border');
    content = content.replace(/bg-white shadow/g, 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)]');
    // Also replace standard bg-white in layout sidebars/topbars
    content = content.replace(/bg-white border-b/g, 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border-b');
    content = content.replace(/bg-white border-r/g, 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border-r');
    content = content.replace(/bg-white border-l/g, 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border-l');
    
    // Borders
    content = content.replace(/border-neutral-200/g, 'border-white/40');
    content = content.replace(/border-neutral-100/g, 'border-white/20');

    // Text color
    content = content.replace(/text-neutral-900/g, 'text-[#2c3e50]');
    content = content.replace(/text-neutral-800/g, 'text-[#2c3e50]');

    // Primary Action Buttons (black -> champagne gradient)
    content = content.replace(/bg-neutral-900 text-white/g, 'bg-gradient-to-br from-[#e6dace] to-[#f2eadf] text-[#333333] border border-white/50');
    content = content.replace(/bg-neutral-900/g, 'bg-gradient-to-br from-[#e6dace] to-[#f2eadf] text-[#333333]');

    // Active state (Purple -> Teal transparent)
    content = content.replace(/bg-\[\#7C3AED\]\/10 text-\[\#7C3AED\]/g, 'bg-[#16a085]/10 text-[#16a085]');
    content = content.replace(/text-\[\#7C3AED\]/g, 'text-[#16a085]');
    content = content.replace(/border-\[\#7C3AED\]/g, 'border-[#16a085]');

    fs.writeFileSync(file, content, 'utf8');
  }
});
console.log("Theme applied to components.");
