import { Sparkles, Instagram, Facebook, Twitter } from 'lucide-react'

export function Footer () {
  return (
    <footer className='border-t border-border bg-card/30 py-12 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12'>
          {/* Brand */}
          <div>
            <div className='flex items-center gap-2 mb-4'>
              <div className='w-8 h-8 bg-primary rounded-lg flex items-center justify-center'>
                <Sparkles className='w-5 h-5 text-primary-foreground' />
              </div>
              <span className='text-xl font-bold'>Lunna</span>
            </div>
            <p className='text-sm text-muted-foreground leading-relaxed mb-4'>
              La plataforma líder en venta de tickets para las mejores discotecas y eventos nocturnos.
            </p>
            <div className='flex items-center gap-3'>
              <a
                href='#'
                className='w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors'
              >
                <Instagram className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors'
              >
                <Facebook className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors'
              >
                <Twitter className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Producto */}
          <div>
            <h3 className='font-semibold mb-4'>Producto</h3>
            <ul className='space-y-3 text-sm'>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Eventos
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Membresía VIP
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  App móvil
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Precios
                </a>
              </li>
            </ul>
          </div>

          {/* RRPP */}
          <div>
            <h3 className='font-semibold mb-4'>Para RRPP</h3>
            <ul className='space-y-3 text-sm'>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Panel RRPP
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Comisiones
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Herramientas
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Solicitar acceso
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className='font-semibold mb-4'>Empresa</h3>
            <ul className='space-y-3 text-sm'>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Blog
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Soporte
                </a>
              </li>
              <li>
                <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className='pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-muted-foreground'>© 2025 Lunna. Todos los derechos reservados.</p>
          <div className='flex items-center gap-6 text-sm'>
            <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
              Privacidad
            </a>
            <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
              Términos
            </a>
            <a href='#' className='text-muted-foreground hover:text-foreground transition-colors'>
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
