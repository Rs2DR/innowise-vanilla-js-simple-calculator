import { Drawer } from './drawer.js';

const overlay = document.querySelector('.calculator__overlay');
const drawer = document.querySelector('.calculator__drawer');
const handle = document.querySelector('.calculator__drawer-handle');
const btn = document.querySelector('.calculator__menu-button');

export const bottomDrawer = new Drawer(overlay, drawer, handle, btn);
bottomDrawer.initialization();
