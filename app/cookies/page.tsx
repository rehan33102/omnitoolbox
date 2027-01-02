import { buildMetadata } from "@/lib/seo";
import Card from "@/components/ui/Card";
export async function generateMetadata(){return buildMetadata({title:"Cookie Policy",description:"How OmniToolBox and Google AdSense use cookies and similar technologies, and how to control them.",path:"/cookies"});}
const S=[
{h:"Essential cookies",p:"We use essential storage for sign-in sessions (if you create an account), theme preference, and remembering dismissals of site notices. The site cannot remember these choices without them."},
{h:"Advertising cookies (Google AdSense)",p:"OmniToolBox displays advertising through Google AdSense. Google and its partners may use cookies to serve ads based on your visits to this and other websites, measure ad performance, and limit how often you see the same ad. You can review and control personalised advertising in your Google Ads Settings (adssettings.google.com) and learn more at policies.google.com/technologies/ads."},
{h:"Analytics",p:"We record anonymous, aggregate usage counts (for example, which tool was opened) to understand which tools are useful. These counts do not include your files or the content you process."},
{h:"Controlling cookies",p:"You can block or delete cookies in your browser settings at any time. Blocking essential cookies may sign you out and reset preferences; tools themselves continue to work."},
{h:"Changes",p:"If our cookie use changes materially, we will update this page and the effective date below."}];
export default function CookiesPage(){return(<div className="container py-10 max-w-3xl"><h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mb-2">Cookie Policy</h1><p className="text-sm text-zinc-500 mb-8">Effective: January 2027</p><div className="space-y-4">{S.map(s=>(<Card key={s.h}><h2 className="font-display font-semibold text-lg mb-2">{s.h}</h2><p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.p}</p></Card>))}</div></div>);}
