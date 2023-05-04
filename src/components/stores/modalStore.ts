import { atom, map } from 'nanostores'
import type { DirectusFile } from '@/types/my-collections'

/** Etat de la modale de menu */
export const isModalMenuOpen = atom(false)

/** Etat de la modale diapo */
export interface modalLightboxState {
  isOpen: Boolean
  idPhotoSelected: DirectusFile['id']
  slides: DirectusFile[]
}

export const modalLightboxState = map<modalLightboxState>({
  isOpen: false,
  idPhotoSelected: '',
  slides: []
})
