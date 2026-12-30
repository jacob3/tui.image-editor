/* eslint-disable */
const fs = require('fs');
const mkdirp = require('mkdirp');
const svgDir = './src/svg';

const SPRITE_HEADER =
  '<?xml version="1.0" encoding="UTF-8"?>' +
  '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">' +
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">';

/**
 * Split an icon into the parts needed for the sprite.
 * The icons are trusted repository files with a single <svg> root and flat <defs> blocks.
 */
function parseIcon(source, filePath) {
  const [, attributes, content] = source.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/) || [];
  const [viewBox] = (attributes && attributes.match(/\bviewBox="[^"]*"/)) || [];

  if (!viewBox) {
    throw new Error(`${filePath} must have an <svg> root element with a viewBox`);
  }

  let defs = '';
  const body = content.replace(/<defs>([\s\S]*?)<\/defs>/g, (_, inner) => {
    defs += inner;

    return '';
  });

  return { viewBox, defs, body };
}

function makeSprite(dir) {
  const targetDir = `${svgDir}/${dir}`;
  let defs = '';
  let symbols = '';

  fs.readdirSync(targetDir).forEach((file) => {
    if (file.match(/^\./)) return;
    const filePath = `${targetDir}/${file}`;
    const id = `${dir}-${file.replace(/\.svg$/, '')}`;
    const icon = parseIcon(fs.readFileSync(filePath, 'utf8'), filePath);

    defs += icon.defs;
    symbols += `<symbol id="${id}" ${icon.viewBox}>${icon.body}</symbol>`;
  });

  fs.writeFileSync(`./dist/svg/${dir}.svg`, `${SPRITE_HEADER}<defs>${defs}</defs>${symbols}</svg>`);
}

mkdirp.sync('./dist/svg');
fs.readdirSync(svgDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .forEach((entry) => makeSprite(entry.name));
