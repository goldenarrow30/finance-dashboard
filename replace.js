const fs = require('fs');
const files = [
  'src/components/Sidebar.jsx', 
  'src/components/Dashboard.jsx', 
  'src/components/Transactions.jsx', 
  'src/components/Header.jsx'
];

files.forEach(f => {
  let code = fs.readFileSync(f, 'utf8');
  code = code.replace(/'white'/g, "'var(--text-main)'");
  code = code.replace(/"white"/g, '"var(--text-main)"');
  code = code.replace(/rgba\(255,255,255,0\.1\)/g, 'var(--bg-hover-subtle)');
  code = code.replace(/rgba\(255,255,255,0\.05\)/g, 'var(--bg-hover-subtle-2)');
  code = code.replace(/rgba\(0,0,0,0\.3\)/g, 'var(--bg-card)'); // Also fix black backgrounds for light mode compatibility
  fs.writeFileSync(f, code);
  console.log(`Updated ${f}`);
});
