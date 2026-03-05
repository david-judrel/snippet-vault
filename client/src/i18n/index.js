import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        explore: 'Explore',
        create: 'Create',
        search: 'Search snippets...'
      },
      auth: {
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        username: 'Username',
        email: 'Email',
        password: 'Password',
        noAccount: "Don't have an account?",
        hasAccount: 'Already have an account?'
      },
      snippet: {
        title: 'Title',
        description: 'Description',
        code: 'Code',
        language: 'Language',
        tags: 'Tags',
        tagsHint: 'Separate with commas',
        public: 'Public',
        private: 'Private',
        create: 'Create Snippet',
        update: 'Update Snippet',
        delete: 'Delete',
        edit: 'Edit',
        likes: 'likes',
        comments: 'comments',
        copy: 'Copy Code',
        copied: 'Copied!',
        noSnippets: 'No snippets found',
        by: 'by'
      },
      comment: {
        add: 'Add a comment...',
        submit: 'Post',
        noComments: 'No comments yet. Be the first!'
      },
      search: {
        title: 'Search Results',
        noResults: 'No results found',
        filters: 'Filters',
        language: 'Language',
        all: 'All'
      },
      profile: {
        snippets: 'Snippets',
        likes: 'Likes Received',
        joined: 'Joined'
      },
      common: {
        loading: 'Loading...',
        error: 'An error occurred',
        retry: 'Retry'
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        explore: 'Explorer',
        create: 'Créer',
        search: 'Rechercher des snippets...'
      },
      auth: {
        login: 'Connexion',
        register: 'Inscription',
        logout: 'Déconnexion',
        username: "Nom d'utilisateur",
        email: 'Email',
        password: 'Mot de passe',
        noAccount: 'Pas de compte ?',
        hasAccount: 'Déjà un compte ?'
      },
      snippet: {
        title: 'Titre',
        description: 'Description',
        code: 'Code',
        language: 'Langage',
        tags: 'Tags',
        tagsHint: 'Séparez par des virgules',
        public: 'Public',
        private: 'Privé',
        create: 'Créer un snippet',
        update: 'Modifier',
        delete: 'Supprimer',
        edit: 'Éditer',
        likes: 'j\'aime',
        comments: 'commentaires',
        copy: 'Copier le code',
        copied: 'Copié !',
        noSnippets: 'Aucun snippet trouvé',
        by: 'par'
      },
      comment: {
        add: 'Ajouter un commentaire...',
        submit: 'Publier',
        noComments: 'Pas encore de commentaires.'
      },
      search: {
        title: 'Résultats de recherche',
        noResults: 'Aucun résultat',
        filters: 'Filtres',
        language: 'Langage',
        all: 'Tous'
      },
      profile: {
        snippets: 'Snippets',
        likes: "J'aime reçus",
        joined: 'Rejoint'
      },
      common: {
        loading: 'Chargement...',
        error: 'Une erreur est survenue',
        retry: 'Réessayer'
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: 'Inicio',
        explore: 'Explorar',
        create: 'Crear',
        search: 'Buscar snippets...'
      },
      auth: {
        login: 'Iniciar sesión',
        register: 'Registrarse',
        logout: 'Cerrar sesión',
        username: 'Usuario',
        email: 'Correo',
        password: 'Contraseña',
        noAccount: '¿No tienes cuenta?',
        hasAccount: '¿Ya tienes cuenta?'
      },
      snippet: {
        title: 'Título',
        description: 'Descripción',
        code: 'Código',
        language: 'Lenguaje',
        tags: 'Etiquetas',
        tagsHint: 'Separa con comas',
        public: 'Público',
        private: 'Privado',
        create: 'Crear snippet',
        update: 'Actualizar',
        delete: 'Eliminar',
        edit: 'Editar',
        likes: 'me gusta',
        comments: 'comentarios',
        copy: 'Copiar código',
        copied: '¡Copiado!',
        noSnippets: 'No se encontraron snippets',
        by: 'por'
      },
      comment: {
        add: 'Agregar un comentario...',
        submit: 'Publicar',
        noComments: 'Sin comentarios aún.'
      },
      search: {
        title: 'Resultados de búsqueda',
        noResults: 'Sin resultados',
        filters: 'Filtros',
        language: 'Lenguaje',
        all: 'Todos'
      },
      profile: {
        snippets: 'Snippets',
        likes: 'Me gusta recibidos',
        joined: 'Se unió'
      },
      common: {
        loading: 'Cargando...',
        error: 'Ocurrió un error',
        retry: 'Reintentar'
      }
    }
  },
  de: {
    translation: {
      nav: {
        home: 'Startseite',
        explore: 'Entdecken',
        create: 'Erstellen',
        search: 'Snippets suchen...'
      },
      auth: {
        login: 'Anmelden',
        register: 'Registrieren',
        logout: 'Abmelden',
        username: 'Benutzername',
        email: 'E-Mail',
        password: 'Passwort',
        noAccount: 'Kein Konto?',
        hasAccount: 'Bereits ein Konto?'
      },
      snippet: {
        title: 'Titel',
        description: 'Beschreibung',
        code: 'Code',
        language: 'Sprache',
        tags: 'Tags',
        tagsHint: 'Mit Kommas trennen',
        public: 'Öffentlich',
        private: 'Privat',
        create: 'Snippet erstellen',
        update: 'Aktualisieren',
        delete: 'Löschen',
        edit: 'Bearbeiten',
        likes: 'Gefällt mir',
        comments: 'Kommentare',
        copy: 'Code kopieren',
        copied: 'Kopiert!',
        noSnippets: 'Keine Snippets gefunden',
        by: 'von'
      },
      comment: {
        add: 'Kommentar hinzufügen...',
        submit: 'Posten',
        noComments: 'Noch keine Kommentare.'
      },
      search: {
        title: 'Suchergebnisse',
        noResults: 'Keine Ergebnisse',
        filters: 'Filter',
        language: 'Sprache',
        all: 'Alle'
      },
      profile: {
        snippets: 'Snippets',
        likes: 'Erhaltene Likes',
        joined: 'Beigetreten'
      },
      common: {
        loading: 'Laden...',
        error: 'Ein Fehler ist aufgetreten',
        retry: 'Wiederholen'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;
