import { Section } from './sections.jsx'

// This template's pages, in code. Each <Section> is an ordinary component
// call: change its props, replace it with your own JSX, add anything you
// like, delete what you do not want. Nothing reads a document to undo you.
// The look — fonts, colours, spacing, the header — is src/theme.css.

// The Google Fonts these pages and theme.css name. Add a key when you use a new one.
export const fonts = ["cormorant", "dm-sans"]

export function Header() {
  return <div style={{ display: 'contents' }}>
    <Section section={{
        id: "header",
        type: "shop_header",
        props: {
          search: true
        }
      }} />
    <Section section={{
        id: "ship-to",
        type: "ship_to",
        props: {
          label: "Enviar a",
          ask_on_entry: true
        }
      }} />
  </div>
}

export function Home() {
  return <main>
    <Section section={{
        id: "hero",
        type: "hero",
        props: {
          title: "Una pieza para todos los días",
          subtitle: "Anillos, aretes y collares para llevar puestos o para regalar.",
          button_label: "Ver la vitrina",
          design: {
            variant: "overlay"
          }
        }
      }} />
    <Section section={{
        id: "showcase",
        type: "product_grid",
        props: {
          title: "La vitrina",
          chips: true,
          limit: 12,
          design: {
            columns: 4
          }
        }
      }} />
    <Section section={{
        id: "choosing",
        type: "rich_text",
        props: {
          title: "Elegir sin afán",
          body: "Si es para ti, piensa en lo que ya usas y en lo que quieres llevar a diario. Si es un regalo, mira las joyas que esa persona repite: el tamaño, el color y la forma dicen casi todo.",
          button_label: "Ver todas las piezas",
          image_side: "left"
        }
      }} />
    <Section section={{
        id: "questions",
        type: "faq",
        props: {
          title: "Antes de elegir",
          items: [
            {
              question: "¿Cómo sé mi talla de anillo?",
              answer: "Rodea el dedo con una tira de papel, marca donde se cruza y mide esa distancia en milímetros: esa es la circunferencia. Mídelo al final del día, cuando los dedos están un poco más grandes."
            },
            {
              question: "¿Qué largo de cadena elijo?",
              answer: "De 40 a 45 cm queda en la base del cuello. De 50 a 60 cm cae sobre el pecho. Si dudas, mide una cadena que ya uses y te guste."
            },
            {
              question: "¿Cómo cuido mis joyas?",
              answer: "Póntelas de últimas, después del perfume y las cremas. Quítatelas para nadar o hacer ejercicio, guarda cada pieza por separado y límpialas con un paño suave y seco."
            }
          ]
        }
      }} />
    <Section section={{
        id: "benefits",
        type: "benefits",
        props: {}
      }} />
  </main>
}

export function Product() {
  return <main>
    <Section section={{
        id: "detail",
        type: "product_detail",
        props: {
          design: {
            variant: "split"
          }
        }
      }} />
    <Section section={{
        id: "suggested",
        type: "product_suggested",
        props: {
          title: "Sigue mirando",
          limit: 4,
          design: {
            columns: 4
          }
        }
      }} />
  </main>
}
