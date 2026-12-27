import assert from 'node:assert/strict';
import { test } from 'node:test';
import { generateSwiftCode } from '../src/utils/codeGenerationUtils.ts';

const component = (type, props) => ({ type, props });
const project = components => ({ name: 'Demo', screens: [{ name: 'Home', components }] });

test('escapes literal text, quotes, backslashes, interpolation and control characters in Swift output', () => {
  const text = 'Hi "Swift"\\(danger)\n\t\r\0\x7f café';
  const escaped = String.raw`Hi \"Swift\"\\(danger)\u{a}\u{9}\u{d}\u{0}\u{7f} café`;
  const out = generateSwiftCode(project([
    component('navbar', {title: text}),
    component('text', {content: text, variant: 'h1'}),
    component('text', {content: text, variant: 'h2'}),
    component('text', {content: text}),
    component('button', {label: text}),
    component('list', {items:[{title:text,price:text}]}),
  ]));
  assert.ok(out.includes('.navigationTitle("' + escaped + '")'));
  assert.equal(out.split('Text("' + escaped + '")').length - 1, 6);
  assert.ok(!out.includes(text));
});
test('ordinary literals and fallback labels are unchanged', () => {
  const out = generateSwiftCode(project([
    component('navbar', {}),
    component('text', {variant: 'h1'}),
    component('text', {variant: 'h2'}),
    component('text', {}),
    component('button', {label: 'Continue'}),
    component('list', {items:[{title:'Cup',price:'$2'}]}),
  ]));
  for (const label of ['Heading','Subheading','Text content','Continue','Cup','$2']) {
    assert.ok(out.includes('Text("' + label + '")'), label);
  }
  assert.ok(out.includes('.navigationTitle("Home")'));
});
