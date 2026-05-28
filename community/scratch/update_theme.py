import os
import re

files = [
    '/Users/kunaludhani/profile/community/src/public/pages/community/CommunityLayout.jsx',
    '/Users/kunaludhani/profile/community/src/public/pages/community/CommunityGlobalNews.jsx',
    '/Users/kunaludhani/profile/community/src/public/pages/community/CommunityBranch.jsx'
]

for file in files:
    if os.path.exists(file):
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()

        # Backgrounds
        content = content.replace('bg-neutral-50', 'bg-[#f7f9fc]')
        
        # Cards and Glassmorphism (safely targeting specific class sequences)
        content = content.replace('bg-white border', 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border')
        content = content.replace('bg-white shadow', 'bg-white/60 backdrop-blur-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.02)]')
        content = content.replace('bg-white text-black', 'bg-gradient-to-br from-[#e6dace] to-[#f2eadf] text-[#333333] shadow-[0_10px_30px_rgba(0,0,0,0.02)]')

        
        # Borders
        content = content.replace('border-neutral-200', 'border-white/40')
        content = content.replace('border-neutral-100', 'border-white/20')

        # Text color
        content = content.replace('text-neutral-900', 'text-[#2c3e50]')
        content = content.replace('text-neutral-800', 'text-[#2c3e50]')

        # Primary Action Buttons
        content = content.replace('bg-neutral-900 text-white', 'bg-gradient-to-br from-[#e6dace] to-[#f2eadf] text-[#333333] border border-white/50')
        content = content.replace('bg-neutral-900 border border-neutral-900', 'bg-gradient-to-br from-[#e6dace] to-[#f2eadf] border border-white/50')
        content = content.replace('bg-neutral-900', 'bg-[#2c3e50]') # Fallback for other bg-neutral-900

        # Active state (Purple -> Teal transparent)
        content = content.replace('bg-[#7C3AED]/10 text-[#7C3AED]', 'bg-[#16a085]/10 text-[#16a085]')
        content = content.replace('text-[#7C3AED]', 'text-[#16a085]')
        content = content.replace('border-[#7C3AED]', 'border-[#16a085]')
        content = content.replace('bg-[#7C3AED]', 'bg-[#16a085]')

        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)

print("Ethereal theme applied to JSX files.")
