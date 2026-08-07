# Produtcs and user management dashboard


## Architecture

### api/client.ts

Création de la constante qui va stocker notre URL de base :

```ts
import ky from "ky";

export const api = ky.create({
  prefix: "https://dummyjson.com/",
});
```

### api/http.ts

Création des méthodes génériques :

- **get**: Pour la récupération des données
- **post**: Pour l'ajout
- **put**: Pour la mise à jour
- **delete**: Pour la suppression

### services/

- categories.service.ts: Contient la requete de recuperation de la liste des categories: `getAll`

- product.service.ts: Constient toutes les requetes concernants les produits; `getAll(), getOne(id), search(params), getCategories(), sortByCategory(cat), post(data), put(id, data), del(id)`

- user.service.ts: contient toutes les requetes concernants les utilisateurs; `getAll(), getOne(id), search(params)`

### hooks/

- **useProducts()**: Fait appel a toutes les fonctions du service produits et retourne:
  - La liste des produits: `products`
  - Un produit : `product`
  - La liste des categories: `categories`
  - L'etat de chargement: `loading`
  - L'etat d'erreur: `error`
  - Les fonctions:
    - de recherche: `search`
    - de filtre: `filter`
    - de recuperation d'un produit: `getOne`
    - d'ajout: `addProduct`
    - de mise ajour: `updateProduct`
    - de suppression: `deleteProduct`

- **useCategories()**: Fait appel a la fonction de recuperation des categories et retourne:
  - La liste des categories: `categories`
  - Les Etats:
    - d'erreur: `error`
    - de chargement: `loading`

- **useUsers()**: Appel les fonctions des utilisateurs `getAll() et getOne(id)` pour retourner :
  - La liste des utilisateurs : `Users`
  - Un utilisateur: `User`
  - Les Etats:
    - d'erreur: `error`
    - de chargement: `loading`

- **usePagination**: Contient la logique pour la pagination et retourne:
  - Les produits a afficher: `productsToShow`
  - La page actuel: `actualPage`
  - Le nombre de page: `numberOfPage`
  - Les fonctions:
    - Pour aller a la page precedente: `GoToPrevPage`
    - Pour aller a la page suivant: `GoToNextPage`
    - Pour changer de page: `setActualPage`

### schemas/

- schema: Contient le schema de validation d'un produit lors de sa mise a jour
