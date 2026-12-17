import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Brain,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Filter,
  Flame,
  FolderKanban,
  GraduationCap,
  LayoutGrid,
  Library,
  LineChart,
  ListChecks,
  LogOut,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Settings,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";

const uploadedWorkspaceImage = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";

const courses = [
  {
    id: 1,
    title: "Designing with Data",
    instructor: "Maya Chen",
    category: "Product design",
    progress: 68,
    lessons: "8 of 12 lessons",
    duration: "3h 40m left",
    accent: "lavender",
    icon: Brain,
    iconTone: "violet",
    status: "In progress",
    price: 29,
    isPaid: true,
  },
  {
    id: 2,
    title: "Creative Coding Lab",
    instructor: "Jon Bell",
    category: "Development",
    progress: 42,
    lessons: "5 of 14 lessons",
    duration: "6h 15m left",
    accent: "peach",
    icon: Zap,
    iconTone: "orange",
    status: "In progress",
    price: 35,
    isPaid: true,
  },
  {
    id: 3,
    title: "The Art of Storytelling",
    instructor: "Elena Rossi",
    category: "Communication",
    progress: 18,
    lessons: "2 of 10 lessons",
    duration: "4h 05m left",
    accent: "mint",
    icon: Sparkles,
    iconTone: "green",
    status: "Just started",
    price: 0,
    isPaid: false,
  },
  {
    id: 4,
    title: "Strategy for Makers",
    instructor: "Owen Wright",
    category: "Business",
    progress: 0,
    lessons: "0 of 9 lessons",
    duration: "2h 50m total",
    accent: "sky",
    icon: Target,
    iconTone: "blue",
    status: "New",
    price: 19,
    isPaid: true,
  },
];

const categories = ["All courses", "Product design", "Development", "Communication", "Business"];
const activityBars = [38, 54, 46, 74, 61, 86, 58, 69, 50, 78, 64, 92, 72, 82];
const activityDays = ["M", "T", "W", "T", "F", "S", "S"];

function AppLogo() {
  return (
    <div className="brand-lockup">
      <div className="brand-mark"><span /><span /><span /></div>
      <div>
        <span className="brand-name">luma</span>
        <span className="brand-caption">learning studio</span>
      </div>
    </div>
  );
}

function Sidebar({ active, onNavigate, open, onClose, onLogout }) {
  const mainItems = [
    { label: "Overview", icon: LayoutGrid },
    { label: "My learning", icon: Library },
    { label: "Explore", icon: Compass },
    { label: "Attendance", icon: CalendarDays },
    { label: "Payments", icon: Check },
    { label: "Assignments", icon: ListChecks, badge: "3" },
  ];
  const communityItems = [
    { label: "Study groups", icon: Users },
    { label: "Leaderboard", icon: Trophy },
  ];

  return (
    <>
      <div className={`sidebar-backdrop ${open ? "visible" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <AppLogo />
          <button className="icon-button mobile-close" aria-label="Close menu" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">A</div>
          <div className="workspace-meta"><strong>Devansh Garg's workspace</strong><span>Personal plan</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>
        <nav className="sidebar-nav">
          <p className="nav-label">Workspace</p>
          {mainItems.map(({ label, icon: Icon, badge }) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => onNavigate(label)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{badge && <em>{badge}</em>}
            </button>
          ))}
          <p className="nav-label nav-label-spaced">Community</p>
          {communityItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? "active" : ""}`} onClick={() => onNavigate(label)}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><Sparkles size={15} /></div>
            <strong>Make it a habit</strong>
            <span>10 min a day compounds.</span>
            <div className="tip-progress"><span /></div>
            <small>4 day streak <Flame size={12} fill="currentColor" /></small>
          </div>
          <button className="nav-item" onClick={() => onNavigate("Settings")}><Settings size={18} /><span>Settings</span></button>
          <button className="nav-item" onClick={onLogout}><LogOut size={18} /><span>Sign out</span></button>
        </div>
      </aside>
    </>
  );
}

function ProgressRing({ value }) {
  const radius = 27;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;
  return (
    <div className="progress-ring" aria-label={`${value}% complete`}>
      <svg viewBox="0 0 68 68">
        <circle className="ring-track" cx="34" cy="34" r={radius} />
        <circle className="ring-value" cx="34" cy="34" r={radius} style={{ strokeDasharray: circumference, strokeDashoffset: dashOffset }} />
      </svg>
      <strong>{value}%</strong>
    </div>
  );
}

function CourseCard({ course, onContinue }) {
  const Icon = course.icon;
  return (
    <article className={`course-card course-${course.accent}`}>
      <div className="course-card-top">
        <div className={`course-icon ${course.iconTone}`}><Icon size={19} /></div>
        <button className="more-button" aria-label={`More options for ${course.title}`} onClick={() => toast(`Options opened for ${course.title}`)}><MoreHorizontal size={19} /></button>
      </div>
      <div className="course-copy">
        <span className="eyebrow">{course.category}</span>
        <h3>{course.title}</h3>
        <p>with {course.instructor}</p>
      </div>
      <div className="course-bottom">
        <ProgressRing value={course.progress} />
        <div className="course-metrics"><strong>{course.status}</strong><span>{course.lessons}</span><span><Clock3 size={12} /> {course.duration}</span></div>
        <button className="mini-play" aria-label={`Continue ${course.title}`} onClick={() => onContinue(course)}><Play size={14} fill="currentColor" /></button>
      </div>
    </article>
  );
}

function WeeklyActivity() {
  const [offset, setOffset] = useState(0);
  const ranges = ["Sep 8 – 14, 2025", "Sep 15 – 21, 2025", "Sep 22 – 28, 2025"];
  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div><span className="eyebrow">Your rhythm</span><h2>Weekly activity</h2></div>
        <div className="activity-actions"><button className="date-select" onClick={() => setOffset((value) => value >= 1 ? 0 : value + 1)}><CalendarDays size={14} /> {ranges[offset + 1]} <ChevronDown size={14} /></button><button className="icon-button" aria-label="More activity options" onClick={() => toast(`Activity options for ${ranges[offset + 1]}`)}><MoreHorizontal size={17} /></button></div>
      </div>
      <div className="activity-summary"><div><strong>6h 24m</strong><span>learning time</span></div><div className="activity-delta"><ArrowUpRight size={15} /><strong>18%</strong><span>vs last week</span></div></div>
      <div className="bar-chart" aria-label="Weekly activity chart">
        <div className="chart-grid"><span /><span /><span /><span /></div>
        <div className="bar-list">
          {activityBars.map((height, index) => <div className={`bar-wrap ${index === 11 ? "highlight" : ""}`} key={`${offset}-${index}`}><div className="bar" style={{ height: `${height}%` }} /><small>{activityDays[index % 7]}</small></div>)}
        </div>
      </div>
      <div className="chart-footer"><span><span className="legend-dot" /> Focus time</span><span>Goal: 7h / week <Target size={13} /></span><div className="range-controls"><button aria-label="Previous week" onClick={() => setOffset(Math.max(0, offset - 1))}><ChevronLeft size={15} /></button><button aria-label="Next week" onClick={() => setOffset(Math.min(1, offset + 1))}><ChevronRight size={15} /></button></div></div>
    </section>
  );
}

function GoalCard() {
  return (
    <section className="goal-card">
      <div className="goal-orbit orbit-one" /><div className="goal-orbit orbit-two" />
      <div className="goal-head"><span className="eyebrow">This month's focus</span><button className="more-button" onClick={() => toast("Goal editor opened")}><MoreHorizontal size={18} /></button></div>
      <div className="goal-icon"><Target size={20} /></div>
      <h2>Build your creative<br /><em>practice.</em></h2>
      <p>Keep showing up for the work that matters to you.</p>
      <div className="goal-stat"><div><strong>14</strong><span>of 20 sessions</span></div><div className="goal-track"><span style={{ width: "70%" }} /></div><strong>70%</strong></div>
      <button className="text-button" onClick={() => toast("Goal details opened")}>View goal details <ArrowUpRight size={15} /></button>
    </section>
  );
}

export default function Home({ onLogout }) {
  const [activeNav, setActiveNav] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All courses");
  const [query, setQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [videoLesson, setVideoLesson] = useState(null);
  const [checkoutCourse, setCheckoutCourse] = useState(null);
  const [paymentForm, setPaymentForm] = useState({ number: "", expiry: "", cvc: "" });
  const [purchases, setPurchases] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    Promise.all([api.purchases(), api.attendanceHistory()])
      .then(([purchaseResponse, attendanceResponse]) => {
        setPurchases(purchaseResponse.purchases || []);
        setAttendance(attendanceResponse.attendance || []);
      })
      .catch(() => {});
  }, []);

  const filteredCourses = useMemo(() => courses.filter((course) => {
    const matchesCategory = activeCategory === "All courses" || course.category === activeCategory;
    const searchText = `${course.title} ${course.instructor} ${course.category}`.toLowerCase();
    return matchesCategory && searchText.includes(query.toLowerCase());
  }), [activeCategory, query]);

  const handleNavigate = (label) => {
    setActiveNav(label);
    setMenuOpen(false);
  };

  const videoIds = { 1: "M7lc1UVf-VE", 2: "M7lc1UVf-VE", 3: "M7lc1UVf-VE", 4: "M7lc1UVf-VE" };
  const onContinue = async (course) => {
    try { const response = await api.lesson(course.id, 0); setVideoLesson({ ...response.lesson, title: course.title }); }
    catch { setVideoLesson({ title: course.title, courseId: course.id, lessonIndex: 0, youtubeEmbedUrl: `https://www.youtube-nocookie.com/embed/${videoIds[course.id]}?rel=0&modestbranding=1` }); toast.info("Demo video opened. Start the backend to enforce paid access and save attendance."); }
  };
  const onEnroll = (course) => { setPaymentForm({ number: "", expiry: "", cvc: "" }); setCheckoutCourse(course); };
  const completeCheckout = async (event) => { event.preventDefault(); if (!checkoutCourse) return; if (checkoutCourse.price > 0 && (paymentForm.number.replace(/\s/g, "").length < 12 || paymentForm.expiry.length < 4 || paymentForm.cvc.length < 3)) { toast.error("Enter the test card number, expiry, and CVC"); return; } try { const response = await api.checkout(checkoutCourse.id); if (response.checkoutUrl) window.location.href = response.checkoutUrl; else { if (response.purchase) setPurchases((items) => [response.purchase, ...items]); toast.success(`${checkoutCourse.title} purchased successfully`); setCheckoutCourse(null); } } catch (error) { toast.error(error.message || "Checkout failed. Start the backend API."); } };
  const onContinueTab = (label) => setActiveNav(label);
  const markAttendance = async (courseId, lessonIndex = 0) => {
    try {
      const response = await api.attendance(courseId, lessonIndex);
      setAttendance((items) => items.some((item) => item.id === response.attendance.id) ? items : [response.attendance, ...items]);
      toast.success(response.alreadyMarked ? "Attendance was already marked today" : "Attendance marked successfully");
    } catch (error) {
      toast.error(error.message || "Unable to mark attendance. Start the backend API.");
    }
  };

  return (
    <div className="app-shell">
      <Sidebar active={activeNav} onNavigate={handleNavigate} open={menuOpen} onClose={() => setMenuOpen(false)} onLogout={onLogout} />
      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={13} /><strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <div className="search-shell"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your learning" aria-label="Search your learning" /><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setShowNotifications((value) => !value)}><Bell size={18} /><span /></button>
            <div className="profile-chip"><div className="profile-avatar">DG</div><div><strong>Devansh Garg</strong><span>Explorer</span></div><ChevronDown size={14} /></div>
            {showNotifications && <div className="notification-popover"><div className="popover-title"><strong>Notifications</strong><span>2 new</span></div><div className="notification-item"><span className="notification-bullet coral" /><div><strong>New lesson unlocked</strong><p>Data storytelling is ready for you.</p></div></div><div className="notification-item"><span className="notification-bullet violet" /><div><strong>Study group starts soon</strong><p>Product Critique · Today at 6:00 PM</p></div></div><button onClick={() => { setShowNotifications(false); toast("All notifications marked as read"); }}>Mark all as read <Check size={13} /></button></div>}
          </div>
        </header>

{activeNav === "Overview" ? (
        <div className="content-wrap">
          <section className="welcome-section">
            <div><div className="welcome-kicker"><span className="live-dot" /> Wednesday, September 17</div><h1>Good afternoon, Devansh <span>✦</span></h1><p>A little progress every day adds up to something big.</p></div>
            <div className="streak-pill"><div className="streak-flame"><Flame size={18} fill="currentColor" /></div><div><strong>4 day streak</strong><span>Keep it going!</span></div><ArrowUpRight size={16} /></div>
          </section>

          <section className="featured-grid">
            <div className="continue-card">
              <div className="continue-text"><span className="eyebrow">Pick up where you left off</span><h2>Designing with<br /><em>Data</em></h2><p>Lesson 8 · Finding the story in the noise</p><button className="primary-button" onClick={() => onContinue(courses[0])}>Continue lesson <Play size={14} fill="currentColor" /></button></div>
              <div className="continue-visual"><div className="visual-glow" /><div className="data-orbit orbit-a" /><div className="data-orbit orbit-b" /><img src={uploadedWorkspaceImage} alt="Learner working in a modern workspace" /><div className="image-overlay" /><div className="lesson-badge"><span>68%</span><small>course progress</small></div></div>
            </div>
            <GoalCard />
          </section>

          <section className="section-block">
            <div className="section-heading"><div><span className="eyebrow">Your library</span><h2>Continue learning</h2></div><button className="subtle-button" onClick={() => onContinueTab("My learning")}>View all <ArrowUpRight size={15} /></button></div>
            <div className="category-row">{categories.map((category) => <button key={category} className={activeCategory === category ? "selected" : ""} onClick={() => setActiveCategory(category)}>{category}</button>)}<button className="filter-button" onClick={() => toast("Course filters are active — choose a category above")}><Filter size={14} /> Filters</button></div>
            <div className="course-grid">{filteredCourses.length ? filteredCourses.map((course) => <CourseCard key={course.id} course={course} onContinue={onContinue} />) : <div className="empty-state"><Search size={22} /><strong>No courses found</strong><span>Try a different search or category.</span><button onClick={() => { setQuery(""); setActiveCategory("All courses"); }}>Clear filters</button></div>}</div>
          </section>

          <section className="bottom-grid">
            <WeeklyActivity />
            <section className="panel quick-panel">
              <div className="panel-heading"><div><span className="eyebrow">Small wins</span><h2>Quick actions</h2></div><button className="icon-button" onClick={() => toast("Quick actions menu opened")}><MoreHorizontal size={17} /></button></div>
              <button className="quick-action" onClick={() => toast("Daily reflection opened")}><div className="quick-action-icon violet-bg"><MessageCircle size={17} /></div><div><strong>Daily reflection</strong><span>How did learning feel today?</span></div><ArrowUpRight size={15} /></button>
              <button className="quick-action" onClick={() => toast("Your saved notes are opening")}><div className="quick-action-icon orange-bg"><BookOpen size={17} /></div><div><strong>Review saved notes</strong><span>12 notes waiting for you</span></div><ArrowUpRight size={15} /></button>
              <button className="quick-action" onClick={() => toast("Study group finder opened")}><div className="quick-action-icon green-bg"><Users size={17} /></div><div><strong>Find a study buddy</strong><span>Meet learners like you</span></div><ArrowUpRight size={15} /></button>
              <div className="quote-card"><Sparkles size={16} /><p>“The expert in anything was once a beginner.”</p><span>— Helen Hayes</span></div>
            </section>
          </section>

          <footer className="page-footer"><span>© 2025 Luma Learning Studio</span><span>Built for curious minds <span className="footer-star">✦</span></span></footer>
        </div>
        ) : (
          <div className="content-wrap compact-wrap"><WorkspaceView activeNav={activeNav} onContinue={onContinue} onEnroll={onEnroll} purchases={purchases} attendance={attendance} onMarkAttendance={markAttendance} /></div>
        )}
        {checkoutCourse && <div className="checkout-backdrop" onClick={() => setCheckoutCourse(null)}><form className="checkout-modal" onSubmit={completeCheckout} onClick={(event) => event.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">Secure checkout</span><h2>{checkoutCourse.price ? "Complete your purchase" : "Enroll for free"}</h2></div><button type="button" className="icon-button" onClick={() => setCheckoutCourse(null)} aria-label="Close checkout"><X size={17} /></button></div><div className="checkout-course"><div className={`course-icon ${checkoutCourse.iconTone}`}><checkoutCourse.icon size={19} /></div><div><strong>{checkoutCourse.title}</strong><span>{checkoutCourse.instructor} · {checkoutCourse.category}</span></div><b>{checkoutCourse.price ? `$${checkoutCourse.price}.00` : "Free"}</b></div>{checkoutCourse.price > 0 && <><label>Card number<input inputMode="numeric" placeholder="4242 4242 4242 4242" value={paymentForm.number} onChange={(event) => setPaymentForm({ ...paymentForm, number: event.target.value })} /></label><div className="checkout-fields"><label>Expiry<input placeholder="12/30" value={paymentForm.expiry} onChange={(event) => setPaymentForm({ ...paymentForm, expiry: event.target.value })} /></label><label>CVC<input placeholder="123" value={paymentForm.cvc} onChange={(event) => setPaymentForm({ ...paymentForm, cvc: event.target.value })} /></label></div><p className="checkout-hint">Test mode: use 4242 4242 4242 4242. No real payment is taken.</p></>}<button className="primary-button checkout-submit" type="submit">{checkoutCourse.price ? `Pay $${checkoutCourse.price}.00` : "Start course"} <ArrowRight size={15} /></button></form></div>}
        {videoLesson && <div className="video-modal-backdrop" role="presentation" onClick={() => setVideoLesson(null)}><section className="video-modal" role="dialog" aria-modal="true" aria-label={`${videoLesson.title} lesson`} onClick={(event) => event.stopPropagation()}><div className="video-modal-head"><div><span className="eyebrow">Private lesson room</span><h2>{videoLesson.title}</h2></div><button className="icon-button" aria-label="Close lesson" onClick={() => setVideoLesson(null)}><X size={18} /></button></div><div className="video-frame"><iframe src={videoLesson.youtubeEmbedUrl} title={videoLesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div><div className="video-modal-foot"><span>Video is embedded for viewing inside this learning space.</span><button className="primary-button compact" onClick={() => markAttendance(videoLesson.courseId, videoLesson.lessonIndex)}>Mark attendance <Check size={14} /></button></div></section></div>}
      </main>
    </div>
  );
}


function ViewHeader({ eyebrow, title, description, action, onAction }) {
  return <div className="view-header"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action && <button className="primary-button compact" onClick={onAction}>{action}<ArrowUpRight size={14} /></button>}</div>;
}
function ArrowRightIcon() { return <ChevronRight size={17} className="row-arrow" />; }
function MyLearningView({ onContinue }) {
  const active = courses.filter((course) => course.progress > 0);
  return <div className="workspace-view"><ViewHeader eyebrow="Your library" title="My learning" description="Pick up a course, review your milestones, and keep your momentum moving." action="Browse courses" onAction={() => toast("Explore tab selected from your library")} /><div className="metric-row"><div className="metric-card"><span className="metric-icon violet-bg"><BookOpen size={17} /></span><strong>4</strong><span>courses enrolled</span></div><div className="metric-card"><span className="metric-icon orange-bg"><Clock3 size={17} /></span><strong>6h 24m</strong><span>focus time this week</span></div><div className="metric-card"><span className="metric-icon green-bg"><Trophy size={17} /></span><strong>14</strong><span>sessions completed</span></div></div><div className="view-section-title"><div><span className="eyebrow">In progress</span><h2>Keep going</h2></div><span className="soft-count">{active.length} active courses</span></div><div className="learning-list">{active.map((course) => <button className="learning-row" key={course.id} onClick={() => onContinue(course)}><div className={`course-icon ${course.iconTone}`}><course.icon size={18} /></div><div className="learning-row-copy"><strong>{course.title}</strong><span>{course.instructor} · {course.lessons}</span></div><div className="row-progress"><span><i style={{ width: `${course.progress}%` }} /></span><strong>{course.progress}%</strong></div><ArrowRightIcon /></button>)}</div><div className="two-column-panels"><section className="panel insight-panel"><span className="eyebrow">This week</span><h2>Consistency beats intensity.</h2><p>You have studied 4 days in a row. One more focused session keeps your streak alive.</p><button className="text-button" onClick={() => toast("Focus timer started")}>Start a focus session <ArrowUpRight size={14} /></button></section><section className="panel notes-panel"><span className="eyebrow">Saved notes</span><h2>12 notes to revisit</h2><p>Your highlights from Designing with Data and Creative Coding Lab are waiting.</p><button className="text-button" onClick={() => toast("Saved notes opened")}>Review notes <ArrowUpRight size={14} /></button></section></div></div>;
}
function ExploreView({ onEnroll }) {
  const featured = [...courses].sort((a, b) => b.progress - a.progress);
  return <div className="workspace-view"><ViewHeader eyebrow="Curated for you" title="Explore courses" description="Find your next spark across design, development, communication, and business." action="View learning paths" onAction={() => toast("Learning paths opened")} /><div className="explore-hero"><div><span className="eyebrow">Featured path</span><h2>Build a creative<br /><em>practice.</em></h2><p>A four-course path for turning curiosity into confident work.</p><button className="primary-button compact" onClick={() => toast("Creative practice path saved")}>Save path <Plus size={14} /></button></div><div className="path-orbit"><div /><div /><Sparkles size={30} /></div></div><div className="view-section-title"><div><span className="eyebrow">Recommended</span><h2>Courses worth a look</h2></div><span className="soft-count">{featured.length} results</span></div><div className="explore-grid">{featured.map((course) => <article className={`explore-card course-${course.accent}`} key={course.id}><div className="explore-card-top"><div className={`course-icon ${course.iconTone}`}><course.icon size={18} /></div><span>{course.category}</span></div><h3>{course.title}</h3><p>with {course.instructor}</p><div className="explore-meta"><span>{course.duration}</span><span>{course.isPaid ? `$${course.price} · Stripe test mode` : "Free enrollment"}</span></div><button className="secondary-button" onClick={() => onEnroll(course)}>{course.isPaid ? `Buy now · $${course.price}` : "Enroll for free"}<ArrowRight size={14} /></button></article>)}</div></div>;
}
function AssignmentsView() {
  const assignments = [{ title: "Data story critique", course: "Designing with Data", due: "Due tomorrow", status: "In review", tone: "violet" }, { title: "Generative sketchbook", course: "Creative Coding Lab", due: "Due Sep 24", status: "Not started", tone: "orange" }, { title: "Narrative arc outline", course: "The Art of Storytelling", due: "Due Sep 27", status: "Draft saved", tone: "green" }, { title: "Maker strategy canvas", course: "Strategy for Makers", due: "Due Oct 02", status: "Not started", tone: "blue" }];
  return <div className="workspace-view"><ViewHeader eyebrow="Stay on track" title="Assignments" description="A clear view of the work that moves your learning forward." action="Add assignment" onAction={() => toast("New assignment form opened")} /><div className="assignment-summary"><div><strong>3</strong><span>active tasks</span></div><div><strong>1</strong><span>in review</span></div><div><strong>86%</strong><span>on-time rate</span></div><div className="assignment-progress"><span><i /></span><small>Weekly completion</small></div></div><div className="assignment-toolbar"><div className="fake-tabs"><button className="active">All assignments</button><button onClick={() => toast("Upcoming assignments selected")}>Upcoming</button><button onClick={() => toast("Completed assignments selected")}>Completed</button></div><button className="filter-button" onClick={() => toast("Assignment filters opened")}><Filter size={14} /> Filters</button></div><div className="assignment-list">{assignments.map((assignment) => <article className="assignment-row" key={assignment.title}><div className={`assignment-symbol ${assignment.tone}`}><ListChecks size={18} /></div><div className="assignment-copy"><strong>{assignment.title}</strong><span>{assignment.course}</span></div><span className="assignment-due">{assignment.due}</span><span className={`assignment-status ${assignment.tone}`}>{assignment.status}</span><button className="icon-button" onClick={() => toast(`${assignment.title} opened`)} aria-label={`Open ${assignment.title}`}><ChevronRight size={17} /></button></article>)}</div></div>;
}
function CommunityView({ leaderboard = false }) {
  const people = [{ name: "Maya Chen", initials: "MC", detail: "Product design · 18 day streak", score: "12,840", tone: "violet" }, { name: "Jon Bell", initials: "JB", detail: "Development · 12 day streak", score: "10,960", tone: "orange" }, { name: "Devansh Garg", initials: "DG", detail: "Explorer · 4 day streak", score: "8,420", tone: "green" }, { name: "Elena Rossi", initials: "ER", detail: "Communication · 3 day streak", score: "7,980", tone: "blue" }];
  return <div className="workspace-view"><ViewHeader eyebrow={leaderboard ? "Friendly competition" : "Learn together"} title={leaderboard ? "Leaderboard" : "Study groups"} description={leaderboard ? "See how your weekly learning rhythm compares with the community." : "Find thoughtful people to learn with, share feedback, and stay accountable."} action={leaderboard ? "Share progress" : "Find a group"} onAction={() => toast(leaderboard ? "Progress sharing opened" : "Group finder opened")} />{leaderboard ? <div className="leaderboard-card"><div className="leaderboard-head"><div><span className="eyebrow">September sprint</span><h2>Community ranking</h2></div><span className="rank-pill">Your rank · #24</span></div>{people.map((person, index) => <div className={`leader-row ${person.name.startsWith("Devansh") ? "you" : ""}`} key={person.name}><strong className="rank-number">{index + 1}</strong><div className={`profile-avatar ${person.tone}`}>{person.initials}</div><div className="leader-copy"><strong>{person.name}</strong><span>{person.detail}</span></div><strong className="leader-score">{person.score}<small> pts</small></strong><button className="icon-button" onClick={() => toast(`Viewing ${person.name}'s profile`)}><ChevronRight size={16} /></button></div>)}</div> : <div className="group-grid">{[{ title: "Product Critique Club", members: "248 members", next: "Today · 6:00 PM", tone: "violet" }, { title: "Creative Coding Lab", members: "96 members", next: "Tomorrow · 7:30 PM", tone: "orange" }, { title: "Quiet Study Room", members: "1.2k members", next: "Open all day", tone: "green" }].map((group) => <article className="group-card" key={group.title}><div className={`group-icon ${group.tone}`}><Users size={19} /></div><h2>{group.title}</h2><p>{group.members}</p><div className="group-next"><span>{group.next}</span><button className="secondary-button" onClick={() => toast(`Joined ${group.title}`)}>Join group <ArrowRight size={14} /></button></div></article>)}</div>}</div>;
}
function SettingsView() {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  return <div className="workspace-view"><ViewHeader eyebrow="Your preferences" title="Settings" description="Shape your workspace so it supports the way you learn best." /><div className="settings-grid"><section className="settings-card"><div className="settings-card-head"><div className="profile-avatar large">DG</div><div><span className="eyebrow">Profile</span><h2>Devansh Garg</h2><p>devanshgarg112@gmail.com</p></div><button className="secondary-button" onClick={() => toast("Profile editor opened")}>Edit profile</button></div><label className="settings-field"><span>Display name</span><input defaultValue="Devansh Garg" /></label><label className="settings-field"><span>Learning goal</span><select defaultValue="Build a creative practice"><option>Build a creative practice</option><option>Learn a new skill</option><option>Prepare for a project</option></select></label></section><section className="settings-card"><div className="settings-card-head simple"><div><span className="eyebrow">Workspace</span><h2>Learning preferences</h2></div></div><label className="setting-toggle"><span><strong>Email updates</strong><small>Weekly progress and reminders</small></span><input type="checkbox" checked={emailUpdates} onChange={(event) => setEmailUpdates(event.target.checked)} /><i /></label><label className="setting-toggle"><span><strong>Compact course cards</strong><small>Fit more learning into your screen</small></span><input type="checkbox" checked={compactMode} onChange={(event) => setCompactMode(event.target.checked)} /><i /></label><button className="danger-button" onClick={() => toast("Account controls opened")}>Account & privacy <ArrowRight size={14} /></button></section></div></div>;
}
function AttendanceView({ attendance, onMarkAttendance }) {
  return <div className="workspace-view"><ViewHeader eyebrow="Verified learning time" title="Attendance" description="Mark the lesson you are watching and keep a reliable record of your learning sessions." /><div className="attendance-banner"><div className="metric-icon green-bg"><Check size={18} /></div><div><strong>{attendance.length} sessions recorded</strong><span>Your attendance is saved through the backend and visible to the administrator.</span></div></div><div className="view-section-title"><div><span className="eyebrow">Today's register</span><h2>Mark a lesson attended</h2></div><span className="soft-count">One mark per lesson each day</span></div><div className="attendance-course-list">{courses.map((course) => <article className="attendance-course" key={course.id}><div className={`course-icon ${course.iconTone}`}><course.icon size={18} /></div><div className="learning-row-copy"><strong>{course.title}</strong><span>{course.instructor} · Lesson 1 · {course.lessons}</span></div><span className="attendance-status">{attendance.some((item) => item.courseId === course.id) ? "Recorded" : "Not marked"}</span><button className="primary-button compact" onClick={() => onMarkAttendance(course.id, 0)}><Check size={14} /> Mark attendance</button></article>)}</div><section className="panel attendance-history"><div className="panel-heading"><div><span className="eyebrow">Saved record</span><h2>Recent attendance</h2></div></div>{attendance.length ? attendance.slice(0, 8).map((item) => <div className="history-row" key={item.id}><span className="history-check"><Check size={14} /></span><div><strong>{courses.find((course) => course.id === item.courseId)?.title || `Course ${item.courseId}`}</strong><span>Lesson {Number(item.lessonIndex) + 1} · {item.date}</span></div><small>Present</small></div>) : <div className="empty-state"><CalendarDays size={22} /><strong>No attendance recorded yet</strong><span>Open a lesson or use Mark attendance above.</span></div>}</section></div>;
}

function PaymentsView({ purchases, onEnroll }) {
  return <div className="workspace-view"><ViewHeader eyebrow="Secure enrollment" title="Payments & access" description="Buy a course with the visible checkout gateway or review the courses already unlocked for you." /><div className="payment-banner"><div className="metric-icon violet-bg"><Check size={18} /></div><div><strong>Stripe test checkout is ready</strong><span>Use 4242 4242 4242 4242, any future expiry, and any 3-digit CVC.</span></div><span className="payment-mode">TEST MODE</span></div><div className="view-section-title"><div><span className="eyebrow">Course catalog</span><h2>Choose your next course</h2></div><span className="soft-count">{purchases.length} purchases</span></div><div className="payment-course-grid">{courses.map((course) => { const owned = purchases.some((purchase) => purchase.courseId === course.id && purchase.status === "paid"); return <article className="payment-course" key={course.id}><div className="payment-course-head"><div className={`course-icon ${course.iconTone}`}><course.icon size={18} /></div><strong>{owned ? "Unlocked" : course.isPaid ? `$${course.price}` : "Free"}</strong></div><h3>{course.title}</h3><p>{course.instructor} · {course.category}</p><button className={owned ? "secondary-button" : "primary-button compact"} onClick={() => owned ? toast.success("Course already unlocked") : onEnroll(course)}>{owned ? "Open course" : course.isPaid ? "Open payment gateway" : "Enroll for free"}<ArrowRight size={14} /></button></article>; })}</div><section className="panel purchase-history"><div className="panel-heading"><div><span className="eyebrow">Transaction history</span><h2>Your purchases</h2></div></div>{purchases.length ? purchases.map((purchase) => <div className="history-row" key={purchase.id}><span className="history-check"><Check size={14} /></span><div><strong>{courses.find((course) => course.id === purchase.courseId)?.title || `Course ${purchase.courseId}`}</strong><span>{purchase.provider || "demo"} checkout · {new Date(purchase.createdAt).toLocaleDateString()}</span></div><small>${Number(purchase.amount || 0).toFixed(2)}</small></div>) : <div className="empty-state"><CreditCardIcon /><strong>No purchases yet</strong><span>Select a course above to open checkout.</span></div>}</section></div>;
}

function CreditCardIcon() { return <Check size={22} />; }

function WorkspaceView({ activeNav, onContinue, onEnroll, purchases, attendance, onMarkAttendance }) {
  if (activeNav === "My learning") return <MyLearningView onContinue={onContinue} />;
  if (activeNav === "Explore") return <ExploreView onEnroll={onEnroll} />;
  if (activeNav === "Attendance") return <AttendanceView attendance={attendance} onMarkAttendance={onMarkAttendance} />;
  if (activeNav === "Payments") return <PaymentsView purchases={purchases} onEnroll={onEnroll} />;
  if (activeNav === "Assignments") return <AssignmentsView />;
  if (activeNav === "Study groups") return <CommunityView />;
  if (activeNav === "Leaderboard") return <CommunityView leaderboard />;
  if (activeNav === "Settings") return <SettingsView />;
  return null;
}
