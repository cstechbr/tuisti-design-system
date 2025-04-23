
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent,
  Badge,
  Input,
  Label,
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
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

const ComponentsPage = () => {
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
      title: 'Componentes',
      description: 'Explore a biblioteca Tuisti UI e suas possibilidades',
      button: 'Botões',
      input: 'Inputs',
      card: 'Cards',
      badge: 'Badges',
      avatar: 'Avatares',
      home: 'Início',
      docs: 'Documentação',
      variants: 'Variantes',
      styles: 'Estilos para diferentes ações',
      sizes: 'Tamanhos',
      sizes_desc: 'Diferentes tamanhos para diferentes contextos',
      states: 'Estados',
      states_desc: 'Diferentes estados para diferentes interações',
      normal: 'Normal',
      disabled: 'Desativado',
      loading: 'Carregando',
      with_icons: 'Com Ícones',
      with_icons_desc: 'Adicione ícones para melhorar as dicas visuais',
      left_icon: 'Ícone à Esquerda',
      right_icon: 'Ícone à Direita',
      basic_inputs: 'Inputs Básicos',
      basic_inputs_desc: 'Inputs de texto padrão para formulários',
      default_input: 'Input Padrão',
      disabled_input: 'Input Desativado',
      type_something: 'Digite algo...',
      input_variations: 'Variações de Input',
      input_variations_desc: 'Diferentes estilos de input para diferentes propósitos',
      input_with_icon: 'Input com Ícone',
      search: 'Buscar...',
      input_with_error: 'Input com Erro',
      error_required: 'Este campo é obrigatório',
      enter_value: 'Insira um valor',
      default_card: 'Card Padrão',
      standard_card: 'Um componente card padrão',
      card_desc: 'Cards são úteis para agrupar conteúdo relacionado e ações. Eles fornecem um contêiner flexível com padrões sensíveis.',
      learn_more: 'Saiba Mais',
      hoverable_card: 'Card com Hover',
      hoverable_desc: 'Um card com efeitos de hover',
      hoverable_info: 'Este card possui uma animação de hover. Tente passar o mouse sobre ele para ver o efeito. É útil para elementos interativos.',
      glass_card: 'Card de Vidro',
      glass_desc: 'Um card com efeito glassmorphism',
      glass_info: 'Este card tem um efeito de vidro que funciona particularmente bem com fundos coloridos ou imagens.',
      badge_variants: 'Variantes de Badge',
      badge_variants_desc: 'Diferentes estilos para diferentes contextos',
      with_icon: 'Com Ícone',
      removable: 'Removível',
      badge_removed: 'Badge removido',
      avatar_sizes: 'Tamanhos e Formas de Avatar',
      avatar_sizes_desc: 'Diferentes tamanhos e formas para diferentes contextos',
      get_started: 'Começar'
    },
    en: {
      title: 'Components',
      description: 'Explore the Tuisti UI library and its possibilities',
      button: 'Buttons',
      input: 'Inputs',
      card: 'Cards',
      badge: 'Badges',
      avatar: 'Avatars',
      home: 'Home',
      docs: 'Documentation',
      variants: 'Variants',
      styles: 'Different styles for different actions',
      sizes: 'Sizes',
      sizes_desc: 'Different sizes for different contexts',
      states: 'States',
      states_desc: 'Different states for different interactions',
      normal: 'Normal',
      disabled: 'Disabled',
      loading: 'Loading',
      with_icons: 'With Icons',
      with_icons_desc: 'Add icons to enhance visual cues',
      left_icon: 'Left Icon',
      right_icon: 'Right Icon',
      basic_inputs: 'Basic Inputs',
      basic_inputs_desc: 'Standard text inputs for forms',
      default_input: 'Default Input',
      disabled_input: 'Disabled Input',
      type_something: 'Type something...',
      input_variations: 'Input Variations',
      input_variations_desc: 'Different input styles for different purposes',
      input_with_icon: 'Input with Icon',
      search: 'Search...',
      input_with_error: 'Input with Error',
      error_required: 'This field is required',
      enter_value: 'Enter a value',
      default_card: 'Default Card',
      standard_card: 'A standard card component',
      card_desc: 'Cards are useful for grouping related content and actions. They provide a flexible container with sensible defaults.',
      learn_more: 'Learn More',
      hoverable_card: 'Hoverable Card',
      hoverable_desc: 'A card with hover effects',
      hoverable_info: 'This card has a hover animation. Try hovering over it to see the effect. It\'s useful for interactive elements.',
      glass_card: 'Glass Card',
      glass_desc: 'A card with a glassmorphism effect',
      glass_info: 'This card has a glass-like effect that works particularly well with colorful backgrounds or images.',
      badge_variants: 'Badge Variants',
      badge_variants_desc: 'Different styles for different contexts',
      with_icon: 'With Icon',
      removable: 'Removable',
      badge_removed: 'Badge removed',
      avatar_sizes: 'Avatar Sizes and Shapes',
      avatar_sizes_desc: 'Different sizes and shapes for different contexts',
      get_started: 'Get Started'
    },
    es: {
      title: 'Componentes',
      description: 'Explora la biblioteca Tuisti UI y sus posibilidades',
      button: 'Botones',
      input: 'Entradas',
      card: 'Tarjetas',
      badge: 'Insignias',
      avatar: 'Avatares',
      home: 'Inicio',
      docs: 'Documentación',
      variants: 'Variantes',
      styles: 'Diferentes estilos para diferentes acciones',
      sizes: 'Tamaños',
      sizes_desc: 'Diferentes tamaños para diferentes contextos',
      states: 'Estados',
      states_desc: 'Diferentes estados para diferentes interacciones',
      normal: 'Normal',
      disabled: 'Deshabilitado',
      loading: 'Cargando',
      with_icons: 'Con Iconos',
      with_icons_desc: 'Añade iconos para mejorar las señales visuales',
      left_icon: 'Icono a la Izquierda',
      right_icon: 'Icono a la Derecha',
      basic_inputs: 'Entradas Básicas',
      basic_inputs_desc: 'Entradas de texto estándar para formularios',
      default_input: 'Entrada Predeterminada',
      disabled_input: 'Entrada Deshabilitada',
      type_something: 'Escribe algo...',
      input_variations: 'Variaciones de Entrada',
      input_variations_desc: 'Diferentes estilos de entrada para diferentes propósitos',
      input_with_icon: 'Entrada con Icono',
      search: 'Buscar...',
      input_with_error: 'Entrada con Error',
      error_required: 'Este campo es obligatorio',
      enter_value: 'Introduce un valor',
      default_card: 'Tarjeta Predeterminada',
      standard_card: 'Un componente de tarjeta estándar',
      card_desc: 'Las tarjetas son útiles para agrupar contenido relacionado y acciones. Proporcionan un contenedor flexible con valores predeterminados sensatos.',
      learn_more: 'Saber Más',
      hoverable_card: 'Tarjeta con Hover',
      hoverable_desc: 'Una tarjeta con efectos al pasar el ratón',
      hoverable_info: 'Esta tarjeta tiene una animación al pasar el ratón. Prueba a pasar el ratón para ver el efecto. Es útil para elementos interactivos.',
      glass_card: 'Tarjeta de Vidrio',
      glass_desc: 'Una tarjeta con efecto glassmorphism',
      glass_info: 'Esta tarjeta tiene un efecto similar al vidrio que funciona particularmente bien con fondos coloridos o imágenes.',
      badge_variants: 'Variantes de Insignia',
      badge_variants_desc: 'Diferentes estilos para diferentes contextos',
      with_icon: 'Con Icono',
      removable: 'Eliminable',
      badge_removed: 'Insignia eliminada',
      avatar_sizes: 'Tamaños y Formas de Avatar',
      avatar_sizes_desc: 'Diferentes tamaños y formas para diferentes contextos',
      get_started: 'Comenzar'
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
            <NavbarItem isActive>
              <a href="/components">{t.title}</a>
            </NavbarItem>
            <NavbarItem>
              <a href="/docs">{t.docs}</a>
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
          <NavbarItem isActive>
            <a href="/components">{t.title}</a>
          </NavbarItem>
          <NavbarItem>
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

      {/* Components Showcase */}
      <section className="py-12 px-4 md:px-6">
        <div className="tuisti-container">
          <Tabs defaultValue="buttons" variant="underline">
            <TabList>
              <TabTrigger value="buttons">{t.button}</TabTrigger>
              <TabTrigger value="inputs">{t.input}</TabTrigger>
              <TabTrigger value="cards">{t.card}</TabTrigger>
              <TabTrigger value="badges">{t.badge}</TabTrigger>
              <TabTrigger value="avatars">{t.avatar}</TabTrigger>
            </TabList>

            {/* Buttons Tab */}
            <TabContent value="buttons">
              <h2 className="text-2xl font-bold mb-6">{t.button}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.variants}</CardTitle>
                    <CardDescription>{t.styles}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button>Default</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="link">Link</Button>
                      <Button variant="destructive">Destructive</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.sizes}</CardTitle>
                    <CardDescription>{t.sizes_desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm">Small</Button>
                      <Button>Default</Button>
                      <Button size="lg">Large</Button>
                      <Button size="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path><path d="M8 4H4v4"></path><path d="M16 4h4v4"></path></svg>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.states}</CardTitle>
                    <CardDescription>{t.states_desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button>{t.normal}</Button>
                      <Button disabled>{t.disabled}</Button>
                      <Button isLoading>{t.loading}</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.with_icons}</CardTitle>
                    <CardDescription>{t.with_icons_desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button leftIcon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path><path d="M8 4H4v4"></path><path d="M16 4h4v4"></path></svg>}>
                        {t.left_icon}
                      </Button>
                      <Button rightIcon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path><path d="M8 4H4v4"></path><path d="M16 4h4v4"></path></svg>}>
                        {t.right_icon}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabContent>

            {/* Inputs Tab */}
            <TabContent value="inputs">
              <h2 className="text-2xl font-bold mb-6">{t.input}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.basic_inputs}</CardTitle>
                    <CardDescription>{t.basic_inputs_desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <Label htmlFor="default-input">{t.default_input}</Label>
                      <Input id="default-input" placeholder={t.type_something} />
                      
                      <Label htmlFor="disabled-input">{t.disabled_input}</Label>
                      <Input id="disabled-input" disabled placeholder={t.disabled_input} />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.input_variations}</CardTitle>
                    <CardDescription>{t.input_variations_desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <Label htmlFor="input-with-icon">{t.input_with_icon}</Label>
                      <Input 
                        id="input-with-icon" 
                        leftElement={
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        } 
                        placeholder={t.search} 
                      />
                      
                      <Label htmlFor="error-input">{t.input_with_error}</Label>
                      <Input 
                        id="error-input" 
                        isInvalid 
                        error={t.error_required} 
                        placeholder={t.enter_value} 
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabContent>

            {/* Cards Tab */}
            <TabContent value="cards">
              <h2 className="text-2xl font-bold mb-6">{t.card}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>{t.default_card}</CardTitle>
                    <CardDescription>{t.standard_card}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{t.card_desc}</p>
                  </CardContent>
                  <div className="flex justify-end p-6 pt-4">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </div>
                </Card>

                <Card variant="border" hoverable>
                  <CardHeader>
                    <CardTitle>{t.hoverable_card}</CardTitle>
                    <CardDescription>{t.hoverable_desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{t.hoverable_info}</p>
                  </CardContent>
                  <div className="flex justify-end p-6 pt-4">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </div>
                </Card>

                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>{t.glass_card}</CardTitle>
                    <CardDescription>{t.glass_desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{t.glass_info}</p>
                  </CardContent>
                  <div className="flex justify-end p-6 pt-4">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </div>
                </Card>
              </div>
            </TabContent>

            {/* Badges Tab */}
            <TabContent value="badges">
              <h2 className="text-2xl font-bold mb-6">{t.badge}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>{t.badge_variants}</CardTitle>
                  <CardDescription>{t.badge_variants_desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge 
                      leftIcon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path></svg>
                      }
                    >
                      {t.with_icon}
                    </Badge>
                    <Badge removable onRemove={() => alert(t.badge_removed)}>{t.removable}</Badge>
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Avatars Tab */}
            <TabContent value="avatars">
              <h2 className="text-2xl font-bold mb-6">{t.avatar}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>{t.avatar_sizes}</CardTitle>
                  <CardDescription>{t.avatar_sizes_desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-end gap-4">
                    <Avatar 
                      size="xs" 
                      src="https://i.pravatar.cc/150?img=1" 
                      alt="User 1" 
                    />
                    <Avatar 
                      size="sm" 
                      src="https://i.pravatar.cc/150?img=2" 
                      alt="User 2" 
                    />
                    <Avatar 
                      size="md" 
                      src="https://i.pravatar.cc/150?img=3" 
                      alt="User 3" 
                    />
                    <Avatar 
                      size="lg" 
                      src="https://i.pravatar.cc/150?img=4" 
                      alt="User 4" 
                    />
                    <Avatar 
                      size="xl" 
                      src="https://i.pravatar.cc/150?img=5" 
                      alt="User 5" 
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-6">
                    <Avatar 
                      size="md" 
                      shape="square" 
                      src="https://i.pravatar.cc/150?img=6" 
                      alt="User 6" 
                    />
                    <Avatar 
                      size="md" 
                      fallback="John Doe" 
                      status="online" 
                    />
                    <Avatar 
                      size="md" 
                      fallback="Jane Smith" 
                      status="busy" 
                    />
                    <Avatar 
                      size="md" 
                      fallback="Bob Johnson" 
                      status="away" 
                    />
                    <Avatar 
                      size="md" 
                      fallback="Alice Brown" 
                      status="offline" 
                    />
                  </div>
                </CardContent>
              </Card>
            </TabContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default ComponentsPage;
