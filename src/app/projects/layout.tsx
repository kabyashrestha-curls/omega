import ProjectCategories from "@/components/ProjectCategories"
import Posts from "@/components/Posts"
import RecentProjects from "@/components/RecentProejcts"


export default function BlogLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
        
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3 ">
          <div className="col-span-2 bg-slate-300 p-3">
          {children}
          </div>
          <div className="col-span-1 bg-slate-700 p-3">
            <ProjectCategories />
            <div className="pt-3">
         <RecentProjects></RecentProjects>
            </div>
          </div>
        </div>
    </section>
    )
  }