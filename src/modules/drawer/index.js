import { Drawer } from './drawer.js';

const drawerOverlay = document.querySelector('.calculator__overlay');
const drawerContainer = document.querySelector('.calculator__drawer');
const drawerHandle = document.querySelector('.calculator__drawer-handle');
const drawerToggleBtn = document.querySelector('.calculator__menu-button');

export const drawer = new Drawer(
	drawerOverlay,
	drawerContainer,
	drawerHandle,
	drawerToggleBtn,
);
