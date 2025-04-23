import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent,
  CardFooter,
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
  Form,
  FormGroup,
  FormLabel,
  FormHelperText,
  FormErrorMessage
} from '../components/ui-library';

// Import shadcn components that we'll showcase
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../components/ui/accordion';
import { Alert, AlertTitle, AlertDescription } from '../components/ui/alert';
import { Calendar } from '../components/ui/calendar';
import { Checkbox } from '../components/ui/checkbox';
import { 
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent
} from '../components/ui/collapsible';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '../components/ui/pagination';
import { Switch } from '../components/ui/switch';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '../components/ui/table';
import { format } from 'date-fns';

const ComponentsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeLanguage, setActiveLanguage] = useState('pt');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();
  const [checked, setChecked] = useState<boolean>(false);
  const [switchOn, setSwitchOn] = useState(false);
  const [isCollapsibleOpen, setIsCollapsibleOpen] = useState(false);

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

  const showToast = () => {
    toast({
      title: "Success!",
      description: "This is a toast notification.",
      variant: "default",
    });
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
      form: 'Formulários',
      alert: 'Alertas',
      accordion: 'Acordeões',
      calendar: 'Calendário',
      checkbox: 'Checkbox',
      collapsible: 'Expansível',
      pagination: 'Paginação',
      switch: 'Switch',
      textarea: 'Área de Texto',
      toast: 'Notificações',
      table: 'Tabelas',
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
      get_started: 'Começar',
      show_toast: 'Mostrar Toast',
      toggle_switch: 'Alternar Switch',
      toggle_collapsible: 'Expandir/Recolher',
      collapsible_content: 'Este é o conteúdo expansível que pode ser mostrado ou escondido.',
      select_date: 'Selecione uma data',
      selected_date: 'Data selecionada:',
      table_title: 'Tabela de Exemplo',
      table_description: 'Uma tabela básica para exibir dados',
      accept_terms: 'Aceito os termos e condições',
      form_title: 'Formulário de Exemplo',
      name: 'Nome',
      email: 'Email',
      message: 'Mensagem',
      submit: 'Enviar',
      alert_title: 'Importante!',
      alert_desc: 'Este é um exemplo de alerta para informações importantes'
    },
    en: {
      title: 'Components',
      description: 'Explore the Tuisti UI library and its possibilities',
      button: 'Buttons',
      input: 'Inputs',
      card: 'Cards',
      badge: 'Badges',
      avatar: 'Avatars',
      form: 'Forms',
      alert: 'Alerts',
      accordion: 'Accordions',
      calendar: 'Calendar',
      checkbox: 'Checkbox',
      collapsible: 'Collapsible',
      pagination: 'Pagination',
      switch: 'Switch',
      textarea: 'Textarea',
      toast: 'Toasts',
      table: 'Tables',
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
      get_started: 'Get Started',
      show_toast: 'Show Toast',
      toggle_switch: 'Toggle Switch',
      toggle_collapsible: 'Toggle Collapsible',
      collapsible_content: 'This is the collapsible content that can be shown or hidden.',
      select_date: 'Select a date',
      selected_date: 'Selected date:',
      table_title: 'Example Table',
      table_description: 'A basic table for displaying data',
      accept_terms: 'I accept the terms and conditions',
      form_title: 'Example Form',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Submit',
      alert_title: 'Important!',
      alert_desc: 'This is an example alert for important information'
    },
    es: {
      title: 'Componentes',
      description: 'Explora la biblioteca Tuisti UI y sus posibilidades',
      button: 'Botones',
      input: 'Entradas',
      card: 'Tarjetas',
      badge: 'Insignias',
      avatar: 'Avatares',
      form: 'Formularios',
      alert: 'Alertas',
      accordion: 'Acordeones',
      calendar: 'Calendario',
      checkbox: 'Casilla',
      collapsible: 'Plegable',
      pagination: 'Paginación',
      switch: 'Interruptor',
      textarea: 'Área de Texto',
      toast: 'Notificaciones',
      table: 'Tablas',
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
      get_started: 'Comenzar',
      show_toast: 'Mostrar Toast',
      toggle_switch: 'Cambiar Interruptor',
      toggle_collapsible: 'Alternar Plegable',
      collapsible_content: 'Este es el contenido plegable que se puede mostrar u ocultar.',
      select_date: 'Selecciona una fecha',
      selected_date: 'Fecha seleccionada:',
      table_title: 'Tabla de Ejemplo',
      table_description: 'Una tabla básica para mostrar datos',
      accept_terms: 'Acepto los términos y condiciones',
      form_title: 'Formulario de Ejemplo',
      name: 'Nombre',
      email: 'Correo',
      message: 'Mensaje',
      submit: 'Enviar',
      alert_title: '¡Importante!',
      alert_desc: 'Este es un ejemplo de alerta para información importante'
    }
  };

  const t = translations[activeLanguage];

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Helmet>
        <title>Tuisti UI Components - Modern UI Library for React</title>
        <meta name="description" content="Explore the complete Tuisti UI component library - a modern, accessible and customizable UI library for React applications." />
        <meta name="keywords" content="UI components, React, Tailwind CSS, accessible design, modern UI, web development, frontend library" />
        <link rel="canonical" href="https://tuistiui.com/components" />
        <meta property="og:title" content="Tuisti UI Components" />
        <meta property="og:description" content="Explore our comprehensive UI component library for React applications." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tuistiui.com/components" />
        <meta property="og:image" content="https://tuistiui.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tuisti UI Components" />
        <meta name="twitter:description" content="Explore our comprehensive UI component library for React applications." />
        <meta name="twitter:image" content="https://tuistiui.com/twitter-image.jpg" />
      </Helmet>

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
              <a href="/components" aria-current="page">{t.title}</a>
            </NavbarItem>
            <NavbarItem>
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
                aria-label="Portuguese"
              >
                PT
              </button>
              <button
                className={`px-2 py-1 text-xs rounded-full ${activeLanguage === 'en' ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveLanguage('en')}
                aria-label="English"
              >
                EN
              </button>
              <button
                className={`px-2 py-1 text-xs rounded-full ${activeLanguage === 'es' ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveLanguage('es')}
                aria-label="Spanish"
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
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          />
        </NavbarContent>
        <NavbarMenu isOpen={isMenuOpen}>
          <NavbarItem>
            <a href="/">{t.home}</a>
          </NavbarItem>
          <NavbarItem isActive>
            <a href="/components" aria-current="page">{t.title}</a>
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
            <TabList className="flex flex-wrap">
              <TabTrigger value="buttons">{t.button}</TabTrigger>
              <TabTrigger value="inputs">{t.input}</TabTrigger>
              <TabTrigger value="cards">{t.card}</TabTrigger>
              <TabTrigger value="badges">{t.badge}</TabTrigger>
              <TabTrigger value="avatars">{t.avatar}</TabTrigger>
              <TabTrigger value="forms">{t.form}</TabTrigger>
              <TabTrigger value="alerts">{t.alert}</TabTrigger>
              <TabTrigger value="accordions">{t.accordion}</TabTrigger>
              <TabTrigger value="calendars">{t.calendar}</TabTrigger>
              <TabTrigger value="checkboxes">{t.checkbox}</TabTrigger>
              <TabTrigger value="collapsibles">{t.collapsible}</TabTrigger>
              <TabTrigger value="paginations">{t.pagination}</TabTrigger>
              <TabTrigger value="switches">{t.switch}</TabTrigger>
              <TabTrigger value="textareas">{t.textarea}</TabTrigger>
              <TabTrigger value="toasts">{t.toast}</TabTrigger>
              <TabTrigger value="tables">{t.table}</TabTrigger>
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
                      <Input id="default-input" placeholder={t.type_something} aria-label={t.default_input} />
                      
                      <Label htmlFor="disabled-input">{t.disabled_input}</Label>
                      <Input id="disabled-input" disabled placeholder={t.disabled_input} aria-disabled="true" />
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
                        aria-label={t.search}
                      />
                      
                      <Label htmlFor="error-input">{t.input_with_error}</Label>
                      <Input 
                        id="error-input" 
                        isInvalid 
                        error={t.error_required} 
                        placeholder={t.enter_value} 
                        aria-invalid="true"
                        aria-errormessage="error-message"
                      />
                      <div id="error-message" className="sr-only">{t.error_required}</div>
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
                  <CardFooter className="flex justify-end">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </CardFooter>
                </Card>

                <Card variant="border" hoverable>
                  <CardHeader>
                    <CardTitle>{t.hoverable_card}</CardTitle>
                    <CardDescription>{t.hoverable_desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{t.hoverable_info}</p>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </CardFooter>
                </Card>

                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>{t.glass_card}</CardTitle>
                    <CardDescription>{t.glass_desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{t.glass_info}</p>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button variant="outline" size="sm">{t.learn_more}</Button>
                  </CardFooter>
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

            {/* Forms Tab */}
            <TabContent value="forms">
              <h2 className="text-2xl font-bold mb-6">{t.form}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>{t.form_title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form className="space-y-4">
                    <FormGroup>
                      <FormLabel htmlFor="name" isRequired>{t.name}</FormLabel>
                      <Input id="name" placeholder={t.name} />
                    </FormGroup>
                    <FormGroup>
                      <FormLabel htmlFor="email" isRequired>{t.email}</FormLabel>
                      <Input id="email" type="email" placeholder="example@email.com" />
                      <FormHelperText>We'll never share your email with anyone else.</FormHelperText>
                    </FormGroup>
                    <FormGroup>
                      <FormLabel htmlFor="message">{t.message}</FormLabel>
                      <Textarea id="message" placeholder={t.message} />
                    </FormGroup>
                    <Button type="submit">{t.submit}</Button>
                  </Form>
                </CardContent>
              </Card>
            </TabContent>

            {/* Alerts Tab */}
            <TabContent value="alerts">
              <h2 className="text-2xl font-bold mb-6">{t.alert}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Default Alert</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Alert>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                      </svg>
                      <AlertTitle>{t.alert_title}</AlertTitle>
                      <AlertDescription>{t.alert_desc}</AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Destructive Alert</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Alert variant="destructive">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                      </svg>
                      <AlertTitle>{t.alert_title}</AlertTitle>
                      <AlertDescription>{t.alert_desc}</AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </div>
            </TabContent>

            {/* Accordions Tab */}
            <TabContent value="accordions">
              <h2 className="text-2xl font-bold mb-6">{t.accordion}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Accordion Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Is it accessible?</AccordionTrigger>
                      <AccordionContent>
                        Yes. It adheres to the WAI-ARIA design pattern.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Is it styled?</AccordionTrigger>
                      <AccordionContent>
                        Yes. It comes with default styles that match the other components' aesthetic.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger>Is it animated?</AccordionTrigger>
                      <AccordionContent>
                        Yes. It's animated by default, but you can disable it if you prefer.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </TabContent>

            {/* Calendars Tab */}
            <TabContent value="calendars">
              <h2 className="text-2xl font-bold mb-6">{t.calendar}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>{t.select_date}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-4">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border"
                    />
                    <div className="flex flex-col justify-center">
                      <p>{t.selected_date} {selectedDate ? format(selectedDate, 'PPP') : 'None'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Checkboxes Tab */}
            <TabContent value="checkboxes">
              <h2 className="text-2xl font-bold mb-6">{t.checkbox}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Checkbox Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="terms" 
                      checked={checked} 
                      onCheckedChange={(value) => setChecked(value === true)}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {t.accept_terms}
                    </label>
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Collapsibles Tab */}
            <TabContent value="collapsibles">
              <h2 className="text-2xl font-bold mb-6">{t.collapsible}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Collapsible Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <Collapsible
                    open={isCollapsibleOpen}
                    onOpenChange={setIsCollapsibleOpen}
                    className="w-full space-y-2"
                  >
                    <div className="flex items-center justify-between space-x-4 px-4">
                      <h4 className="text-sm font-semibold">
                        Collapsible Content
                      </h4>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="w-9 p-0">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`h-4 w-4 transition-transform ${isCollapsibleOpen ? "rotate-180" : ""}`}
                          >
                            <polyline points="6 9 12 15 18 9"></polyline>
                          </svg>
                          <span className="sr-only">{t.toggle_collapsible}</span>
                        </Button>
                      </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent className="space-y-2">
                      <div className="rounded-md border px-4 py-3 font-mono text-sm">
                        {t.collapsible_content}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </CardContent>
              </Card>
            </TabContent>

            {/* Pagination Tab */}
            <TabContent value="paginations">
              <h2 className="text-2xl font-bold mb-6">{t.pagination}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Pagination Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">2</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </CardContent>
              </Card>
            </TabContent>

            {/* Switches Tab */}
            <TabContent value="switches">
              <h2 className="text-2xl font-bold mb-6">{t.switch}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Switch Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <Switch id="airplane-mode" checked={switchOn} onCheckedChange={setSwitchOn} />
                    <label
                      htmlFor="airplane-mode"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {t.toggle_switch}
                    </label>
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Textareas Tab */}
            <TabContent value="textareas">
              <h2 className="text-2xl font-bold mb-6">{t.textarea}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Textarea Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid w-full gap-2">
                    <Label htmlFor="message-2">{t.message}</Label>
                    <Textarea placeholder="Type your message here." id="message-2" />
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Toasts Tab */}
            <TabContent value="toasts">
              <h2 className="text-2xl font-bold mb-6">{t.toast}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Toast Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button onClick={showToast}>{t.show_toast}</Button>
                </CardContent>
              </Card>
            </TabContent>

            {/* Tables Tab */}
            <TabContent value="tables">
              <h2 className="text-2xl font-bold mb-6">{t.table}</h2>
              <Card>
                <CardHeader>
                  <CardTitle>{t.table_title}</CardTitle>
                  <CardDescription>{t.table_description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>INV001</TableCell>
                        <TableCell>Paid</TableCell>
                        <TableCell>Credit Card</TableCell>
                        <TableCell className="text-right">$250.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>INV002</TableCell>
                        <TableCell>Pending</TableCell>
                        <TableCell>PayPal</TableCell>
                        <TableCell className="text-right">$125.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>INV003</TableCell>
                        <TableCell>Unpaid</TableCell>
                        <TableCell>Bank Transfer</TableCell>
                        <TableCell className="text-right">$350.00</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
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
