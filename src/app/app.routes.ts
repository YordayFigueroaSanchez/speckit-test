import { Routes } from '@angular/router';
import { MemoryGamePageComponent } from './game/components/memory-game-page.component';

export const routes: Routes = [
	{
		path: '',
		component: MemoryGamePageComponent,
	},
	{
		path: '**',
		redirectTo: '',
	},
];
