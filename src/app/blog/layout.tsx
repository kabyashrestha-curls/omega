import Categories from "@/components/Categories"
import FlagCounter from "@/components/FlagCounter"
import Posts from "@/components/Posts"
import RecentPosts from "@/components/RecentPosts"

export default function BlogLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
        
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3 ">
          <div className="col-span-2 bg-slate-300 ">
          {children}
          </div>
          <div className="col-span-1 bg-slate-700 p-3">
            <Categories />
            <div className="pt-3">
              <RecentPosts />
            </div>  

          </div>
        </div>
    </section>
    )
  }