import { courseCategories } from "@/config";
import { Button } from "@/components/ui/button";
import { useContext, useEffect, useState } from "react";
import { StudentContext } from "@/context/student-context";
import {
  checkCoursePurchaseInfoService,
  fetchStudentViewCourseListService,
} from "@/services";
// import { AuthContext } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  ChevronRight,
  Star,
  Users,
  Clock,
  Award,
  GraduationCap,
  Bookmark,
  Library,
  Search,
  BarChart3,
  Calendar,
  ShieldCheck,
} from "lucide-react";

function StudentHomePage() {
  const { studentViewCoursesList, setStudentViewCoursesList } =
    useContext(StudentContext);
//  const { auth, resetCredentials } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

 // function hadleLogout(){
  //  resetCredentials();
  //  sessionStorage.clear();
//  }

  function handleNavigateToCoursesPage(getCurrentId) {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      category: [getCurrentId],
    };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate("/courses");
  }

  async function fetchAllStudentViewCourses() {
    setIsLoading(true);
    const response = await fetchStudentViewCourseListService();
    if (response?.success) setStudentViewCoursesList(response?.data);
    setIsLoading(false);
  }

  // --- වෙනස් කළ කොටස ---
  // මෙම ශ්‍රිතය සරල කර, සෑම විටම course details පිටුවට යොමු වන ලෙස සකස් කර ඇත.
  function handleCourseNavigate(getCurrentCourseId) {
    navigate(`/course/details/${getCurrentCourseId}`);
  }

  useEffect(() => {
    fetchAllStudentViewCourses();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with University Branding */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto py-4 px-4 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-blue-800 h-10 w-10 rounded-lg flex items-center justify-center mr-3">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-semibold text-gray-800">University Learning Portal</h1>
          </div>
          <Button 
            variant="outline" 
            className="rounded-md border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            onClick={() => navigate('/courses')}
          >
            <Search className="h-4 w-4 mr-2" />
            Quick Search
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto py-16 px-4 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <ShieldCheck className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Secure Academic Platform</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Advance Your Academic Journey
            </h1>
            <p className="text-lg text-blue-100 mb-8">
              Access course materials, track your progress, and engage with your learning community through our comprehensive university platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate('/courses')} 
                className="bg-white text-blue-900 hover:bg-blue-50 font-semibold rounded-md"
              >
                Browse Courses
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-slate-600 border-white text-white hover:bg-white/20 rounded-md"
                onClick={() => navigate('/calendar')}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Academic Calendar
              </Button>
            </div>
          </div>
        </div>
      </section>


      {/* Course Categories Section */}
      <section className="py-16 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Academic Disciplines</h2>
            <p className="text-gray-600">Explore courses across our university's faculties and departments</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {courseCategories.map((categoryItem) => (
              <div 
                key={categoryItem.id}
                className="bg-white rounded-lg p-5 shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-pointer text-center group"
                onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                  {categoryItem.icon || <BookOpen className="h-6 w-6 text-blue-600" />}
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">{categoryItem.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Courses Section */}
      <section className="py-16 px-4 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">My Courses</h2>
              <p className="text-gray-600 mt-2">Continue your learning journey</p>
            </div>
            <Button 
              variant="outline" 
              className="rounded-md border-gray-300 text-gray-700 hover:bg-gray-100"
              onClick={() => navigate('/courses')}
            >
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg overflow-hidden border border-gray-200">
                  <Skeleton className="w-full h-40 rounded-none" />
                  <div className="p-5">
                    <Skeleton className="h-6 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4 mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : studentViewCoursesList && studentViewCoursesList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {studentViewCoursesList.slice(0, 3).map((courseItem) => (
                <div
                  onClick={() => handleCourseNavigate(courseItem?._id)}
                  key={courseItem?._id}
                  className="bg-white rounded-lg overflow-hidden border border-gray-200 cursor-pointer group hover:shadow-md transition-all duration-300"
                >
                  <div className="relative overflow-hidden">
                    <div className="h-40 bg-gradient-to-r from-blue-700 to-blue-600 flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-white opacity-90" />
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-md w-9 h-9 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Bookmark className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                        {courseItem.category || 'Core Course'}
                      </span>
                     
                    </div>
                    
                    <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 h-14">{courseItem?.title}</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      Professor <span className="font-medium text-blue-600">{courseItem?.instructorName}</span>
                    </p>
                    
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                      <span className="text-sm font-medium text-gray-700">Credit: {courseItem.credits || '3'}</span>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{courseItem.duration || 'Semester'} </span>
                      </div>
                    </div>
                    
                    <Button className="w-full mt-4 rounded-md bg-blue-600 hover:bg-blue-700">
                      Continue Learning
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses enrolled</h3>
              <p className="text-gray-500 mb-6">Browse our catalog to find courses for your program</p>
              <Button 
                onClick={() => navigate('/courses')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Explore Course Catalog
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Academic Resources Section */}
      <section className="py-16 px-4 lg:px-8 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Academic Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Library className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Digital Library</h3>
              <p className="text-gray-600 mb-4">Access scholarly articles, journals, and research materials</p>
              <Button 
                variant="outline" 
                className="rounded-md w-full border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={() => navigate('/library')}
              >
                Explore Resources
              </Button>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-green-700" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Academic Support</h3>
              <p className="text-gray-600 mb-4">Connect with tutors, advisors, and writing centers</p>
              <Button 
                variant="outline" 
                className="rounded-md w-full border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={() => navigate('/support')}
              >
                Get Support
              </Button>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Progress Analytics</h3>
              <p className="text-gray-600 mb-4">Track your academic performance and achievements</p>
              <Button 
                variant="outline" 
                className="rounded-md w-full border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={() => navigate('/analytics')}
              >
                View Analytics
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16 px-4 lg:px-8 bg-white border-t border-b border-gray-200">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Academic Calendar</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="bg-blue-100 text-blue-800 font-bold text-lg py-2 rounded-md mb-4">This Week</div>
              <h3 className="font-semibold text-gray-800 mb-2">Midterm Examinations</h3>
              <p className="text-gray-600 text-sm mb-4">October 15-19, 2023</p>
              <Button 
                variant="outline" 
                className="rounded-md text-xs border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Add to Calendar
              </Button>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="bg-amber-100 text-amber-800 font-bold text-lg py-2 rounded-md mb-4">Next Week</div>
              <h3 className="font-semibold text-gray-800 mb-2">Research Paper Deadline</h3>
              <p className="text-gray-600 text-sm mb-4">October 25, 2023</p>
              <Button 
                variant="outline" 
                className="rounded-md text-xs border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Add to Calendar
              </Button>
            </div>
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="bg-green-100 text-green-800 font-bold text-lg py-2 rounded-md mb-4">Next Month</div>
              <h3 className="font-semibold text-gray-800 mb-2">Fall Semester Break</h3>
              <p className="text-gray-600 text-sm mb-4">November 20-24, 2023</p>
              <Button 
                variant="outline" 
                className="rounded-md text-xs border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Add to Calendar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 bg-blue-900 text-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Academic Assistance?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Our support team is available to help with technical issues, course access, and platform questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 font-semibold rounded-md"
              onClick={() => navigate('/support')}
            >
              Contact Support
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-slate-600 border-white text-white hover:bg-white/20 px-8 py-4 font-semibold rounded-md"
              onClick={() => navigate('/faq')}
            >
              FAQ Portal
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentHomePage;