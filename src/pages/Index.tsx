
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Button, 
  Input, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter,
  Badge,
  Label,
  Avatar,
  Breadcrumb,
  BreadcrumbItem,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Tabs,
  TabList,
  TabTrigger,
  TabContent,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  Form,
  FormGroup,
  FormLabel,
  FormHelperText,
  FormErrorMessage,
} from '../components/ui-library';

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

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

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Navbar */}
      <Navbar variant="bordered" isFixed>
        <NavbarBrand>
          <span className="text-2xl font-bold tuisti-gradient-text">Tuisti UI</span>
        </NavbarBrand>
        <NavbarContent>
          <ul className="hidden md:flex items-center space-x-1">
            <NavbarItem isActive>Components</NavbarItem>
            <NavbarItem>Documentation</NavbarItem>
            <NavbarItem>GitHub</NavbarItem>
          </ul>
        </NavbarContent>
        <NavbarContent justify="end">
          <div className="flex items-center gap-2">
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
              Get Started
            </Button>
          </div>
          <NavbarMenuToggle 
            isOpen={isMenuOpen} 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
          />
        </NavbarContent>
        <NavbarMenu isOpen={isMenuOpen}>
          <NavbarItem isActive>Components</NavbarItem>
          <NavbarItem>Documentation</NavbarItem>
          <NavbarItem>GitHub</NavbarItem>
          <Button 
            variant="default" 
            size="sm"
            className="mt-2"
            rightIcon={
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
            }
          >
            Get Started
          </Button>
        </NavbarMenu>
      </Navbar>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6">
        <div className="tuisti-container">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tuisti-gradient-text">
              Tuisti UI
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Componentes leves, estilosos e prontos pra uso.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                size="lg"
                rightIcon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
                }
              >
                Começar a usar
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                rightIcon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                }
              >
                Ver demonstração
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 px-4 md:px-6">
        <div className="tuisti-container">
          <Breadcrumb>
            <BreadcrumbItem href="/">Home</BreadcrumbItem>
            <BreadcrumbItem href="/components">Components</BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>Showcase</BreadcrumbItem>
          </Breadcrumb>
        </div>
      </section>

      {/* Components Showcase */}
      <section className="py-12 px-4 md:px-6">
        <div className="tuisti-container">
          <Tabs defaultValue="buttons" variant="underline">
            <TabList>
              <TabTrigger value="buttons">Buttons</TabTrigger>
              <TabTrigger value="inputs">Inputs</TabTrigger>
              <TabTrigger value="cards">Cards</TabTrigger>
              <TabTrigger value="badges">Badges</TabTrigger>
              <TabTrigger value="avatars">Avatars</TabTrigger>
              <TabTrigger value="modals">Modals</TabTrigger>
              <TabTrigger value="forms">Forms</TabTrigger>
            </TabList>

            {/* Buttons Tab */}
            <TabContent value="buttons">
              <h2 className="text-2xl font-bold mb-6">Buttons</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Button Variants</CardTitle>
                    <CardDescription>Different styles for different actions.</CardDescription>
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
                    <CardTitle>Button Sizes</CardTitle>
                    <CardDescription>Different sizes for different contexts.</CardDescription>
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
                    <CardTitle>Button States</CardTitle>
                    <CardDescription>Different states for different interactions.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button>Normal</Button>
                      <Button disabled>Disabled</Button>
                      <Button isLoading>Loading</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Button with Icons</CardTitle>
                    <CardDescription>Add icons to enhance visual cues.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button leftIcon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path><path d="M8 4H4v4"></path><path d="M16 4h4v4"></path></svg>}>
                        Left Icon
                      </Button>
                      <Button rightIcon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"></path><path d="M18 14l-6-6-6 6"></path><path d="M8 4H4v4"></path><path d="M16 4h4v4"></path></svg>}>
                        Right Icon
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabContent>

            {/* Inputs Tab */}
            <TabContent value="inputs">
              <h2 className="text-2xl font-bold mb-6">Inputs</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Inputs</CardTitle>
                    <CardDescription>Standard text inputs for forms.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <Label htmlFor="default-input">Default Input</Label>
                      <Input id="default-input" placeholder="Type something..." />
                      
                      <Label htmlFor="disabled-input">Disabled Input</Label>
                      <Input id="disabled-input" disabled placeholder="Disabled input" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Input Variations</CardTitle>
                    <CardDescription>Different input styles for different purposes.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <Label htmlFor="input-with-icon">Input with Icon</Label>
                      <Input 
                        id="input-with-icon" 
                        leftElement={
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        } 
                        placeholder="Search..." 
                      />
                      
                      <Label htmlFor="error-input">Input with Error</Label>
                      <Input 
                        id="error-input" 
                        isInvalid 
                        error="This field is required" 
                        placeholder="Enter a value" 
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabContent>

            {/* Cards Tab */}
            <TabContent value="cards">
              <h2 className="text-2xl font-bold mb-6">Cards</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Default Card</CardTitle>
                    <CardDescription>A standard card component.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>Cards are useful for grouping related content and actions. They provide a flexible container with sensible defaults.</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm">Learn More</Button>
                  </CardFooter>
                </Card>

                <Card variant="border" hoverable>
                  <CardHeader>
                    <CardTitle>Hoverable Card</CardTitle>
                    <CardDescription>A card with hover effects.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>This card has a hover animation. Try hovering over it to see the effect. It's useful for interactive elements.</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm">Learn More</Button>
                  </CardFooter>
                </Card>

                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>Glass Card</CardTitle>
                    <CardDescription>A card with a glassmorphism effect.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>This card has a glass-like effect that works particularly well with colorful backgrounds or images.</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm">Learn More</Button>
                  </CardFooter>
                </Card>
              </div>
            </TabContent>

            {/* Badges Tab */}
            <TabContent value="badges">
              <h2 className="text-2xl font-bold mb-6">Badges</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Badge Variants</CardTitle>
                  <CardDescription>Different styles for different contexts.</CardDescription>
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
                      With Icon
                    </Badge>
                    <Badge removable onRemove={() => alert('Badge removed')}>Removable</Badge>
                  </div>
                </CardContent>
              </Card>
            </TabContent>

            {/* Avatars Tab */}
            <TabContent value="avatars">
              <h2 className="text-2xl font-bold mb-6">Avatars</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Avatar Sizes and Shapes</CardTitle>
                  <CardDescription>Different sizes and shapes for different contexts.</CardDescription>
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

            {/* Modals Tab */}
            <TabContent value="modals">
              <h2 className="text-2xl font-bold mb-6">Modals</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Modal Dialog</CardTitle>
                  <CardDescription>A modal dialog for focused interactions.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  
                  <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    size="md"
                  >
                    <ModalHeader>Modal Title</ModalHeader>
                    <ModalBody>
                      <p>This is a modal dialog that can be used to display important information or gather user input without navigating away from the current page.</p>
                      <div className="mt-4">
                        <Input placeholder="Enter some information..." />
                      </div>
                    </ModalBody>
                    <ModalFooter>
                      <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                      <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
                    </ModalFooter>
                  </Modal>
                </CardContent>
              </Card>
            </TabContent>

            {/* Forms Tab */}
            <TabContent value="forms">
              <h2 className="text-2xl font-bold mb-6">Forms</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Form Components</CardTitle>
                  <CardDescription>Building blocks for creating forms.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form onSubmit={(e) => e.preventDefault()}>
                    <FormGroup>
                      <FormLabel htmlFor="form-name" isRequired>Name</FormLabel>
                      <Input id="form-name" placeholder="Enter your name" />
                      <FormHelperText>Your full name as it appears on your ID.</FormHelperText>
                    </FormGroup>

                    <FormGroup>
                      <FormLabel htmlFor="form-email" isRequired>Email</FormLabel>
                      <Input id="form-email" type="email" placeholder="Enter your email" />
                      <FormErrorMessage>Please enter a valid email address.</FormErrorMessage>
                    </FormGroup>

                    <FormGroup isDisabled>
                      <FormLabel htmlFor="form-disabled" isOptional>Disabled Field</FormLabel>
                      <Input id="form-disabled" disabled placeholder="This field is disabled" />
                    </FormGroup>

                    <div className="mt-6">
                      <Button type="submit">Submit Form</Button>
                    </div>
                  </Form>
                </CardContent>
              </Card>
            </TabContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Index;
