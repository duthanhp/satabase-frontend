import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"

// Loading component
function RecapLoading() {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <div className="h-6 w-40 bg-muted rounded animate-pulse"></div>
      </div>
      <div className="space-y-6">
        <div className="h-16 w-full bg-muted rounded animate-pulse"></div>
        <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
        <div className="aspect-[16/9] bg-muted rounded animate-pulse"></div>
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-4 w-full bg-muted rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function RecapPage({ params }: { params: { id: string } }) {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <Link href="/recaps" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Back to Recaps
        </Link>
      </div>

      <div className="text-center py-12">
        <PageHeader className="mb-6">Recap Coming Soon</PageHeader>
        <p className="text-muted-foreground mb-6">
          Individual recap pages are currently under development. We're working on bringing you detailed coverage of
          showcase events.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/recaps">
            <Button variant="outline">Back to Recaps</Button>
          </Link>
          <Link href="/showcase">
            <Button>View Showcases</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

// async function RecapContent({ id }: { id: string }) {
//   try {
//     const response = await getRecap(id)

//     // Handle both single item and array responses
//     const recapData = response.data?.length ? response.data[0] : response.data

//     if (!recapData) {
//       return (
//         <div className="container py-8">
//           <div className="mb-6">
//             <Link href="/recaps" className="text-sm text-muted-foreground hover:text-primary">
//               ← Back to Recaps
//             </Link>
//           </div>
//           <div className="text-center py-12">
//             <h1 className="text-2xl font-bold mb-4">Recap Not Found</h1>
//             <p className="text-muted-foreground mb-6">
//               The recap you're looking for doesn't exist or has been removed.
//             </p>
//             <Link href="/recaps">
//               <Button>Return to Recaps</Button>
//             </Link>
//           </div>
//         </div>
//       )
//     }

//     // Handle direct object structure (no attributes wrapper)
//     const featureImage = getStrapiMediaUrl(recapData.featureImg)
//     const formattedDate = formatDate(recapData.date)
//     const gallery = recapData.gallery || []

//     return (
//       <div className="container py-8">
//         <div className="mb-6">
//           <Link href="/recaps" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
//             <ArrowLeft className="h-4 w-4" />
//             Back to Recaps
//           </Link>
//         </div>

//         <article className="max-w-4xl mx-auto">
//           {/* Header */}
//           <header className="mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <Calendar className="h-4 w-4 text-muted-foreground" />
//               <span className="text-sm text-muted-foreground">{formattedDate}</span>
//             </div>
//             <PageHeader className="mb-6">{recapData.title}</PageHeader>
//             {recapData.excerpt && <p className="text-xl text-muted-foreground leading-relaxed">{recapData.excerpt}</p>}
//           </header>

//           {/* Feature Image */}
//           <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg mb-8">
//             <Image
//               src={featureImage || "/placeholder.svg"}
//               alt={recapData.title}
//               fill
//               className="object-cover"
//               priority
//             />
//           </div>

//           {/* Content */}
//           <div className="prose prose-lg max-w-none mb-12">
//             {recapData.content && (
//               <div className="space-y-6">
//                 {recapData.content.map((block: any, index: number) => {
//                   switch (block.type) {
//                     case "paragraph":
//                       return (
//                         <p key={index} className="text-base leading-relaxed">
//                           {block.children?.map((child: any, childIndex: number) => {
//                             if (child.bold) {
//                               return <strong key={childIndex}>{child.text}</strong>
//                             }
//                             if (child.italic) {
//                               return <em key={childIndex}>{child.text}</em>
//                             }
//                             return child.text
//                           })}
//                         </p>
//                       )
//                     case "heading":
//                       const HeadingTag = `h${block.level}` as keyof JSX.IntrinsicElements
//                       return (
//                         <HeadingTag key={index} className="font-bold mt-8 mb-4">
//                           {block.children?.map((child: any) => child.text).join("")}
//                         </HeadingTag>
//                       )
//                     case "list":
//                       const ListTag = block.format === "ordered" ? "ol" : "ul"
//                       return (
//                         <ListTag key={index} className="space-y-2 ml-6">
//                           {block.children?.map((item: any, itemIndex: number) => (
//                             <li key={itemIndex}>{item.children?.map((child: any) => child.text).join("")}</li>
//                           ))}
//                         </ListTag>
//                       )
//                     case "quote":
//                       return (
//                         <blockquote key={index} className="border-l-4 border-primary pl-6 italic text-lg">
//                           {block.children?.map((child: any) => child.text).join("")}
//                         </blockquote>
//                       )
//                     default:
//                       return null
//                   }
//                 })}
//               </div>
//             )}
//           </div>

//           {/* Gallery */}
//           {gallery.length > 0 && (
//             <section className="mb-12">
//               <h2 className="text-2xl font-bold mb-6">Photo Gallery</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {gallery.map((image: any, index: number) => {
//                   const imageUrl = getStrapiMediaUrl(image)
//                   return (
//                     <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
//                       <Image
//                         src={imageUrl || "/placeholder.svg"}
//                         alt={`Gallery image ${index + 1}`}
//                         fill
//                         className="object-cover hover:scale-105 transition-transform duration-300"
//                       />
//                     </div>
//                   )
//                 })}
//               </div>
//             </section>
//           )}

//           {/* Navigation */}
//           <div className="border-t pt-8">
//             <Link href="/recaps">
//               <Button variant="outline" className="flex items-center gap-2 bg-transparent">
//                 <ArrowLeft className="h-4 w-4" />
//                 Back to All Recaps
//               </Button>
//             </Link>
//           </div>
//         </article>
//       </div>
//     )
//   } catch (error) {
//     console.error("Error fetching recap:", error)
//     return (
//       <div className="container py-8">
//         <div className="mb-6">
//           <Link href="/recaps" className="text-sm text-muted-foreground hover:text-primary">
//             ← Back to Recaps
//           </Link>
//         </div>
//         <div className="text-center py-12">
//           <h1 className="text-2xl font-bold mb-4">Unable to Load Recap</h1>
//           <p className="text-muted-foreground mb-6">
//             We're having trouble loading this recap right now. Please try again later.
//           </p>
//           <Link href="/recaps">
//             <Button>Return to Recaps</Button>
//           </Link>
//         </div>
//       </div>
//     )
//   }
// }
