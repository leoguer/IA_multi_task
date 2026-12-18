# Styles du frontend

- `abstracts/` regroupe les variables de compilation, les fonctions et les mixins Sass. Le fichier `_index.scss` les exporte ensemble.
- `base/` contient les règles globales, la typographie et les variables CSS communes dans `_globals.scss`.
- `themes/` définit les couleurs par thème. Le thème clair est utilisé par défaut. Pour le thème sombre, applique `data-theme="dark"` à la balise `html`.
- `main.scss` rassemble les styles globaux. Pour les activer, importe `./styles/main.scss` dans `src/main.tsx` et `../src/styles/main.scss` dans `.storybook/preview.tsx`.

## Exemple dans components/atoms/Button/Button.module.scss

```scss
@use '../../../styles/abstracts' as ui;

.button {
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--color-primary);

  @include ui.mobile {
    width: 100%;
  }
}
```

