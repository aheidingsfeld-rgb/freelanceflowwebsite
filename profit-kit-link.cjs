const fs = require('node:fs');
const path = 'dist/index.html';
const original = fs.readFileSync(path, 'utf8');
const footer = '<footer class="wrap footer">';
if (original.split(footer).length !== 2) throw Error('Expected exactly one homepage footer.');
const link = '<a href="/products/project-profit-kit/" style="text-decoration:underline">Project Profit Kit · €9</a>';
fs.writeFileSync(path, original.replace(footer, footer + link));
