import { Button } from '@/components/ui/button'
import { Check, Crown, TrendingUp, Percent, Users2 } from 'lucide-react'

const rrppBenefits = [
  'Panel de control exclusivo',
  'Comisiones competitivas por venta',
  'Estadísticas en tiempo real',
  'Códigos promocionales personalizados',
  'Herramientas de marketing',
  'Pagos automáticos'
]

const userBenefits = [
  {
    icon: Crown,
    title: 'Membresía VIP',
    description: 'Accede a eventos exclusivos antes que nadie'
  },
  {
    icon: Percent,
    title: 'Descuentos especiales',
    description: 'Hasta 30% off en eventos seleccionados'
  },
  {
    icon: TrendingUp,
    title: 'Programa de puntos',
    description: 'Gana puntos con cada compra y canjéalos'
  }
]

export function Benefits() {
  return (
    <section id="benefits" className="py-24 px-6 relative bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Para usuarios */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Para usuarios</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Beneficios que marcan la diferencia</h2>

            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Únete a la comunidad Lunna y disfruta de ventajas exclusivas en cada evento
            </p>

            <div className="space-y-6 mb-10">
              {userBenefits.map((benefit, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Crear cuenta gratis
            </Button>
          </div>

          {/* Para RRPP */}
          <div className="bg-linear-to-br from-primary/20 via-secondary/10 to-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full mb-6">
                <Users2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Para RRPP</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Potencia tu negocio</h3>

              <p className="text-muted-foreground mb-8 leading-relaxed">
                Herramientas profesionales para RRPP que quieren llevar sus ventas al siguiente nivel
              </p>

              <div className="space-y-3 mb-10">
                {rrppBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Solicitar acceso RRPP
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
