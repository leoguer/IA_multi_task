# Atomic Design dans le frontend

Pour choisir où placer un composant, regarde le rôle qu’il joue dans l’interface. Par exemple, un bouton permet une action, une barre de recherche associe un champ et un bouton, et un en-tête réunit la recherche, la navigation et le menu du compte.

## Les cinq niveaux

Les chemins ci-dessous partent de `apps/frontend/src/`. Les trois premiers niveaux regroupent les composants réutilisables. Les deux derniers organisent les écrans de l’application.

| Niveau | Dossier | Responsabilité | Exemple |
| --- | --- | --- | --- |
| Atome | `components/atoms/` | Fournir un élément de base | `Button`, `Input` |
| Molécule | `components/molecules/` | Combiner des éléments pour une tâche précise | `SearchBar` |
| Organisme | `components/organisms/` | Former une section autonome de l’interface | `Header`, `Sidebar` |
| Gabarit (template) | `layouts/` | Définir les zones d’un écran et accueillir leur contenu | `DashboardLayout` |
| Page | `pages/` | Assembler un écran avec ses données et ses actions | `DashboardPage` |

Un organisme peut utiliser directement un atome. Crée une molécule quand le regroupement a un rôle clair. Pour garder les composants réutilisables, passe les données et les actions en props. Par exemple, `SearchBar` appelle `onSearch(query)` et la page décide comment récupérer les résultats.

## Ajouter un composant

Crée un dossier en PascalCase et regroupe le composant, ses styles et ses stories au même endroit. Voici un exemple pour un bouton.

```text
components/atoms/Button/
├── Button.tsx
├── Button.module.css
├── Button.stories.tsx
└── index.ts
```

Le fichier `index.ts` peut exposer le composant avec `export { Button } from './Button';`. Ajoute les styles et les tests selon les besoins.

## Documenter les états dans Storybook

Storybook détecte les fichiers `*.stories.tsx` sous `src/`. Le champ `title` définit le chemin dans le menu. Utilise par exemple `Atoms/Button`, `Molecules/SearchBar` ou `Organisms/Header`.

Voici un exemple de `Button.stories.tsx` pour un bouton qui accepte les props `label` et `disabled`.

```tsx
import preview from '../../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
  args: { label: 'Envoyer' },
});

export const Default = meta.story();
export const Disabled = meta.story({
  args: { disabled: true },
});
```

Depuis la racine du dépôt, lance `npm run storybook -w frontend` puis ouvre le groupe **Atoms → Button** pour comparer les deux états une fois le composant et ses stories créés.
