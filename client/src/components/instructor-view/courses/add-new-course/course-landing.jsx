import FormControls from "@/components/common-form/form-controls";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courseLandingPageFormControls } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { useContext } from "react";
import { BookOpen, Target, BarChart3, DollarSign, Users, Clock, Calendar, Globe, FileText } from "lucide-react";
import { Progress } from "@/components/ui/progress";

function CourseLanding() {
  const { courseLandingFormData, setCourseLandingFormData } =
    useContext(InstructorContext);
    
  // Calculate completion percentage
  const calculateCompletion = () => {
    if (!courseLandingFormData || !courseLandingPageFormControls) return 0;
    
    const totalFields = courseLandingPageFormControls.length;
    const filledFields = Object.values(courseLandingFormData).filter(
      value => value !== undefined && value !== null && value !== ''
    ).length;
    
    return Math.round((filledFields / totalFields) * 100);
  };
  
  const completionPercentage = calculateCompletion();

  return (
    <div className="space-y-6">
      {/* Header with progress */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-white rounded-full shadow-sm">
            <BookOpen className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Course Landing Page</h1>
            <p className="text-gray-600">Create a compelling landing page that attracts students to your course</p>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Completion progress</span>
            <span className="text-sm font-medium text-blue-600">{completionPercentage}%</span>
          </div>
          <Progress value={completionPercentage} className="h-2" />
          <p className="text-xs text-gray-500 mt-2">
            Complete all fields to maximize your course's appeal to potential students
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main form content */}
        <div className="lg:col-span-2">
          <Card className="shadow-md border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-xl font-semibold">Course Details</CardTitle>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Provide comprehensive information about your course to help students understand what they'll learn
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <FormControls
                formControls={courseLandingPageFormControls}
                formData={courseLandingFormData}
                setFormData={setCourseLandingFormData}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar with tips and guidance */}
        <div className="space-y-6">
          <Card className="shadow-md border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg font-semibold">Best Practices</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full mt-0.5">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Clear Learning Outcomes</h4>
                  <p className="text-xs text-gray-600">List specific skills students will gain from your course</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full mt-0.5">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Compelling Description</h4>
                  <p className="text-xs text-gray-600">Write engaging copy that highlights the value of your course</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full mt-0.5">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">Target Audience</h4>
                  <p className="text-xs text-gray-600">Clearly define who your course is designed for</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg font-semibold">Quick Stats</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Fields completed</span>
                <span className="font-medium">{completionPercentage}%</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total fields</span>
                <span className="font-medium">{courseLandingPageFormControls?.length || 0}</span>
              </div>
              
              <div className="pt-3 border-t">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Last saved: Just now</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0 bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg font-semibold">Did You Know?</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                Courses with complete landing pages see up to <span className="font-semibold">40% higher</span> enrollment rates. 
                Take time to craft a compelling course description!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default CourseLanding;