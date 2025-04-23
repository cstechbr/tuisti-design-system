
import React, { useState } from 'react';
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  Tabs,
  TabList,
  TabTrigger,
  TabContent,
} from '../components/ui-library';

const DocumentationPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState('pt');

  React.useEffect(() => {
    // Check for user preference
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(isDark);
    
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const translations = {
    pt: {
      title: 'Documentação',
      description: 'Saiba como utilizar os componentes da Tuisti UI',
      installation: 'Instalação',
      usage: 'Uso',
      styling: 'Estilização',
      api: 'API',
      getting_started: 'Começando',
      home: 'Início',
      components: 'Componentes',
      docs: 'Documentação',
      get_started: 'Começar',
      install_with: 'Instale com o seu gerenciador de pacotes favorito:',
      import_components: 'Importe os componentes:',
      use_components: 'Use os componentes em sua aplicação:',
      theme_customization: 'Personalização de temas',
      customize_theme: 'Você pode personalizar o tema modificando seu arquivo tailwind.config.js:',
      component_api: 'API de Componentes',
      button_props: 'Props do Button',
      input_props: 'Props do Input',
      card_props: 'Props do Card',
      badge_props: 'Props do Badge',
      avatar_props: 'Props do Avatar',
      prop: 'Prop',
      type: 'Tipo',
      default: 'Padrão',
      description_prop: 'Descrição', // Renomeado para evitar conflito com 'description'
      variant_desc: 'Variante visual do componente',
      size_desc: 'Tamanho do componente',
      loading_desc: 'Se o botão está em estado de carregamento',
      left_icon_desc: 'Ícone à esquerda do texto',
      right_icon_desc: 'Ícone à direita do texto',
      example: 'Exemplo:',
      result: 'Resultado:'
    },
    en: {
      title: 'Documentation',
      description: 'Learn how to use Tuisti UI components',
      installation: 'Installation',
      usage: 'Usage',
      styling: 'Styling',
      api: 'API',
      getting_started: 'Getting Started',
      home: 'Home',
      components: 'Components',
      docs: 'Documentation',
      get_started: 'Get Started',
      install_with: 'Install with your favorite package manager:',
      import_components: 'Import the components:',
      use_components: 'Use the components in your application:',
      theme_customization: 'Theme customization',
      customize_theme: 'You can customize the theme by modifying your tailwind.config.js file:',
      component_api: 'Component API',
      button_props: 'Button Props',
      input_props: 'Input Props',
      card_props: 'Card Props',
      badge_props: 'Badge Props',
      avatar_props: 'Avatar Props',
      prop: 'Prop',
      type: 'Type',
      default: 'Default',
      description_prop: 'Description', // Renomeado para evitar conflito com 'description'
      variant_desc: 'Visual variant of the component',
      size_desc: 'Size of the component',
      loading_desc: 'Whether the button is in loading state',
      left_icon_desc: 'Icon to the left of the text',
      right_icon_desc: 'Icon to the right of the text',
      example: 'Example:',
      result: 'Result:'
    },
    es: {
      title: 'Documentación',
      description: 'Aprende a utilizar los componentes de Tuisti UI',
      installation: 'Instalación',
      usage: 'Uso',
      styling: 'Estilización',
      api: 'API',
      getting_started: 'Comenzando',
      home: 'Inicio',
      components: 'Componentes',
      docs: 'Documentación',
      get_started: 'Comenzar',
      install_with: 'Instala con tu gestor de paquetes favorito:',
      import_components: 'Importa los componentes:',
      use_components: 'Usa los componentes en tu aplicación:',
      theme_customization: 'Personalización del tema',
      customize_theme: 'Puedes personalizar el tema modificando tu archivo tailwind.config.js:',
      component_api: 'API de Componentes',
      button_props: 'Props del Button',
      input_props: 'Props del Input',
      card_props: 'Props del Card',
      badge_props: 'Props del Badge',
      avatar_props: 'Props del Avatar',
      prop: 'Prop',
      type: 'Tipo',
      default: 'Predeterminado',
      description_prop: 'Descripción', // Renomeado para evitar conflito com 'description'
      variant_desc: 'Variante visual del componente',
      size_desc: 'Tamaño del componente',
      loading_desc: 'Si el botón está en estado de carga',
      left_icon_desc: 'Icono a la izquierda del texto',
      right_icon_desc: 'Icono a la derecha del texto',
      example: 'Ejemplo:',
      result: 'Resultado:'
    }
  };

  const t = translations[activeLanguage];

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Navbar */}
      <Navbar variant="bordered" isFixed>
        <NavbarBrand>
          <a href="/" className="text-2xl font-bold tuisti-gradient-text">Tuisti UI</a>
        </NavbarBrand>
        <NavbarContent>
          <ul className="hidden md:flex items-center space-x-1">
            <NavbarItem>
              <a href="/">{t.home}</a>
            </NavbarItem>
            <NavbarItem>
              <a href="/components">{t.components}</a>
            </NavbarItem>
            <NavbarItem isActive>
              <a href="/docs">{t.docs}</a>
            </NavbarItem>
            <NavbarItem>
              <a href="https://github.com/cstechbr/tuisti-design-system" target="_blank" rel="noopener noreferrer">Github</a>
            </NavbarItem>
          </ul>
        </NavbarContent>
        <NavbarContent justify="end">
          <div className="flex items-center gap-2">
            <div className="flex border rounded-full p-1">
              <button
                className={`px-2 py-1 text-xs rounded-full ${activeLanguage === 'pt' ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveLanguage('pt')}
              >
                PT
              </button>
              <button
                className={`px-2 py-1 text-xs rounded-full ${activeLanguage === 'en' ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveLanguage('en')}
              >
                EN
              </button>
              <button
                className={`px-2 py-1 text-xs rounded-full ${activeLanguage === 'es' ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveLanguage('es')}
              >
                ES
              </button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              )}
            </Button>
            <Button 
              variant="default" 
              size="sm"
              className="hidden md:flex"
              rightIcon={
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
              }
            >
              {t.get_started}
            </Button>
          </div>
          <NavbarMenuToggle 
            isOpen={isMenuOpen} 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
          />
        </NavbarContent>
        <NavbarMenu isOpen={isMenuOpen}>
          <NavbarItem>
            <a href="/">{t.home}</a>
          </NavbarItem>
          <NavbarItem>
            <a href="/components">{t.components}</a>
          </NavbarItem>
          <NavbarItem isActive>
            <a href="/docs">{t.docs}</a>
          </NavbarItem>
        </NavbarMenu>
      </Navbar>

      <div className="pt-24 pb-12 px-4 md:px-6">
        <div className="tuisti-container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">{t.title}</h1>
            <p className="text-xl text-muted-foreground mb-8">{t.description}</p>
          </div>
        </div>
      </div>

      {/* Documentation Content */}
      <section className="py-12 px-4 md:px-6">
        <div className="tuisti-container">
          <div className="flex flex-col md:flex-row gap-8">
            <aside className="md:w-64 flex-shrink-0">
              <div className="sticky top-20">
                <nav className="space-y-1">
                  <a href="#getting-started" className="block py-2 text-sm font-medium">{t.getting_started}</a>
                  <a href="#installation" className="block py-2 text-sm text-muted-foreground hover:text-foreground">{t.installation}</a>
                  <a href="#usage" className="block py-2 text-sm text-muted-foreground hover:text-foreground">{t.usage}</a>
                  <a href="#styling" className="block py-2 text-sm text-muted-foreground hover:text-foreground">{t.styling}</a>
                  <a href="#api" className="block py-2 text-sm text-muted-foreground hover:text-foreground">{t.api}</a>
                </nav>
              </div>
            </aside>
            
            <div className="flex-1">
              <div className="space-y-12">
                <section id="getting-started">
                  <h2 className="text-2xl font-bold mb-4">{t.getting_started}</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="mb-4">
                        Tuisti UI é uma biblioteca de componentes React moderna e acessível para construir interfaces de usuário expressivas e responsivas.
                      </p>
                    </CardContent>
                  </Card>
                </section>

                <section id="installation">
                  <h2 className="text-2xl font-bold mb-4">{t.installation}</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="mb-2">{t.install_with}</p>
                      <pre className="bg-muted p-4 rounded-md mb-4 overflow-x-auto">
                        <code>npm install tuisti-ui</code>
                      </pre>
                      <pre className="bg-muted p-4 rounded-md mb-4 overflow-x-auto">
                        <code>yarn add tuisti-ui</code>
                      </pre>
                      <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                        <code>pnpm add tuisti-ui</code>
                      </pre>
                    </CardContent>
                  </Card>
                </section>

                <section id="usage">
                  <h2 className="text-2xl font-bold mb-4">{t.usage}</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="mb-2">{t.import_components}</p>
                      <pre className="bg-muted p-4 rounded-md mb-4 overflow-x-auto">
                        <code>{`import { Button, Card, Input } from 'tuisti-ui';`}</code>
                      </pre>
                      
                      <p className="mb-2">{t.use_components}</p>
                      <pre className="bg-muted p-4 rounded-md mb-4 overflow-x-auto">
                        <code>{`import { Button } from 'tuisti-ui';

function App() {
  return (
    <Button>Click me</Button>
  );
}`}</code>
                      </pre>
                      
                      <div className="mt-4">
                        <p className="mb-2">{t.result}</p>
                        <div className="bg-muted p-4 rounded-md flex items-center justify-center">
                          <Button>Click me</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                <section id="styling">
                  <h2 className="text-2xl font-bold mb-4">{t.styling}</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="mb-2">{t.theme_customization}</p>
                      <p className="mb-2">{t.customize_theme}</p>
                      <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                        <code>{`// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: [
    // ...
    './node_modules/tuisti-ui/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#9b87f5',
          foreground: '#ffffff',
        },
        // Add your custom colors here
      },
    },
  },
  plugins: [],
}`}</code>
                      </pre>
                    </CardContent>
                  </Card>
                </section>

                <section id="api">
                  <h2 className="text-2xl font-bold mb-4">{t.component_api}</h2>
                  
                  <Tabs defaultValue="button">
                    <TabList>
                      <TabTrigger value="button">Button</TabTrigger>
                      <TabTrigger value="input">Input</TabTrigger>
                      <TabTrigger value="card">Card</TabTrigger>
                      <TabTrigger value="badge">Badge</TabTrigger>
                      <TabTrigger value="avatar">Avatar</TabTrigger>
                    </TabList>
                    
                    <TabContent value="button">
                      <div className="mt-6">
                        <h3 className="text-xl font-bold mb-4">{t.button_props}</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b">
                                <th className="py-2 px-4 text-left">{t.prop}</th>
                                <th className="py-2 px-4 text-left">{t.type}</th>
                                <th className="py-2 px-4 text-left">{t.default}</th>
                                <th className="py-2 px-4 text-left">{t.description}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">variant</td>
                                <td className="py-2 px-4 font-mono text-sm">'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'</td>
                                <td className="py-2 px-4 font-mono text-sm">'default'</td>
                                <td className="py-2 px-4">{t.variant_desc}</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">size</td>
                                <td className="py-2 px-4 font-mono text-sm">'default' | 'sm' | 'lg' | 'icon'</td>
                                <td className="py-2 px-4 font-mono text-sm">'default'</td>
                                <td className="py-2 px-4">{t.size_desc}</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">isLoading</td>
                                <td className="py-2 px-4 font-mono text-sm">boolean</td>
                                <td className="py-2 px-4 font-mono text-sm">false</td>
                                <td className="py-2 px-4">{t.loading_desc}</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">leftIcon</td>
                                <td className="py-2 px-4 font-mono text-sm">ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">{t.left_icon_desc}</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">rightIcon</td>
                                <td className="py-2 px-4 font-mono text-sm">ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">{t.right_icon_desc}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        
                        <div className="mt-4">
                          <p className="font-medium mb-2">{t.example}:</p>
                          <pre className="bg-muted p-4 rounded-md mb-4 overflow-x-auto">
                            <code>{`<Button 
  variant="outline" 
  size="lg" 
  leftIcon={<Icon />}
>
  Click me
</Button>`}</code>
                          </pre>
                        </div>
                      </div>
                    </TabContent>
                    
                    <TabContent value="input">
                      <div className="mt-6">
                        <h3 className="text-xl font-bold mb-4">{t.input_props}</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b">
                                <th className="py-2 px-4 text-left">{t.prop}</th>
                                <th className="py-2 px-4 text-left">{t.type}</th>
                                <th className="py-2 px-4 text-left">{t.default}</th>
                                <th className="py-2 px-4 text-left">{t.description}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">leftElement</td>
                                <td className="py-2 px-4 font-mono text-sm">ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Element to display on the left side of the input</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">rightElement</td>
                                <td className="py-2 px-4 font-mono text-sm">ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Element to display on the right side of the input</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">error</td>
                                <td className="py-2 px-4 font-mono text-sm">string</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Error message to display below the input</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">isInvalid</td>
                                <td className="py-2 px-4 font-mono text-sm">boolean</td>
                                <td className="py-2 px-4 font-mono text-sm">false</td>
                                <td className="py-2 px-4">Whether the input is in an invalid state</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabContent>
                    
                    <TabContent value="card">
                      <div className="mt-6">
                        <h3 className="text-xl font-bold mb-4">{t.card_props}</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b">
                                <th className="py-2 px-4 text-left">{t.prop}</th>
                                <th className="py-2 px-4 text-left">{t.type}</th>
                                <th className="py-2 px-4 text-left">{t.default}</th>
                                <th className="py-2 px-4 text-left">{t.description}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">variant</td>
                                <td className="py-2 px-4 font-mono text-sm">'default' | 'border' | 'glass'</td>
                                <td className="py-2 px-4 font-mono text-sm">'default'</td>
                                <td className="py-2 px-4">Visual style of the card</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">hoverable</td>
                                <td className="py-2 px-4 font-mono text-sm">boolean</td>
                                <td className="py-2 px-4 font-mono text-sm">false</td>
                                <td className="py-2 px-4">Whether the card has hover effects</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabContent>
                    
                    <TabContent value="badge">
                      <div className="mt-6">
                        <h3 className="text-xl font-bold mb-4">{t.badge_props}</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b">
                                <th className="py-2 px-4 text-left">{t.prop}</th>
                                <th className="py-2 px-4 text-left">{t.type}</th>
                                <th className="py-2 px-4 text-left">{t.default}</th>
                                <th className="py-2 px-4 text-left">{t.description}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">variant</td>
                                <td className="py-2 px-4 font-mono text-sm">'default' | 'secondary' | 'outline' | 'destructive'</td>
                                <td className="py-2 px-4 font-mono text-sm">'default'</td>
                                <td className="py-2 px-4">Visual style of the badge</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">size</td>
                                <td className="py-2 px-4 font-mono text-sm">'default' | 'sm' | 'lg'</td>
                                <td className="py-2 px-4 font-mono text-sm">'default'</td>
                                <td className="py-2 px-4">Size of the badge</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">removable</td>
                                <td className="py-2 px-4 font-mono text-sm">boolean</td>
                                <td className="py-2 px-4 font-mono text-sm">false</td>
                                <td className="py-2 px-4">Whether the badge can be removed</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">onRemove</td>
                                <td className="py-2 px-4 font-mono text-sm">() =&gt; void</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Function called when the remove button is clicked</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">leftIcon</td>
                                <td className="py-2 px-4 font-mono text-sm">ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Icon to display on the left side of the badge</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabContent>
                    
                    <TabContent value="avatar">
                      <div className="mt-6">
                        <h3 className="text-xl font-bold mb-4">{t.avatar_props}</h3>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="border-b">
                                <th className="py-2 px-4 text-left">{t.prop}</th>
                                <th className="py-2 px-4 text-left">{t.type}</th>
                                <th className="py-2 px-4 text-left">{t.default}</th>
                                <th className="py-2 px-4 text-left">{t.description}</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">src</td>
                                <td className="py-2 px-4 font-mono text-sm">string</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Image source URL</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">alt</td>
                                <td className="py-2 px-4 font-mono text-sm">string</td>
                                <td className="py-2 px-4 font-mono text-sm">'Avatar'</td>
                                <td className="py-2 px-4">Alternative text for the image</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">size</td>
                                <td className="py-2 px-4 font-mono text-sm">'xs' | 'sm' | 'md' | 'lg' | 'xl'</td>
                                <td className="py-2 px-4 font-mono text-sm">'md'</td>
                                <td className="py-2 px-4">Size of the avatar</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">shape</td>
                                <td className="py-2 px-4 font-mono text-sm">'circle' | 'square'</td>
                                <td className="py-2 px-4 font-mono text-sm">'circle'</td>
                                <td className="py-2 px-4">Shape of the avatar</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">fallback</td>
                                <td className="py-2 px-4 font-mono text-sm">string | ReactNode</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Content to display when image fails to load</td>
                              </tr>
                              <tr className="border-b">
                                <td className="py-2 px-4 font-mono text-sm">status</td>
                                <td className="py-2 px-4 font-mono text-sm">'online' | 'offline' | 'busy' | 'away'</td>
                                <td className="py-2 px-4 font-mono text-sm">-</td>
                                <td className="py-2 px-4">Status indicator to display</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabContent>
                  </Tabs>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DocumentationPage;
