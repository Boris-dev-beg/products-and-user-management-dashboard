# Produtcs and user management dashboard


## Architecture

### api/client.ts
 
Configuration Ky

### api/http.ts

Méthodes génériques :

-   get`<T>`{=html}()
-   post`<T>`{=html}()
-   put`<T>`{=html}()
-   delete`<T>`{=html}()

### services/

-   product.service.ts
-   user.service.ts

### hooks/

-   useProducts()
-   useProduct(id)
-   useCategories()
-   useUsers()
-   useUser(id)

### schemas/

-   Product
-   User
-   CreateProduct