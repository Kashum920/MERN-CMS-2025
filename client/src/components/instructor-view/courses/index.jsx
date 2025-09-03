import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { Delete, Edit, Plus, Users, DollarSign, BarChart3 } from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

function InstructorCourses({ listOfCourses }) {
  const navigate = useNavigate();
  const {
    setCurrentEditedCourseId,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
  } = useContext(InstructorContext);
  const [isDeleting, setIsDeleting] = useState(null);

  const handleDelete = (courseId) => {
    setIsDeleting(courseId);
    // Simulate delete process
    setTimeout(() => {
      console.log("Course deleted:", courseId);
      setIsDeleting(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track performance of your courses
          </p>
        </div>
        <Button
          onClick={() => {
            setCurrentEditedCourseId(null);
            setCourseLandingFormData(courseLandingInitialFormData);
            setCourseCurriculumFormData(courseCurriculumInitialFormData);
            navigate("/instructor/create-new-course");
          }}
          className="p-6 gap-2"
        >
          <Plus className="h-5 w-5" />
          Create New Course
        </Button>
      </div>

      {/* Stats Overview */}
      {listOfCourses && listOfCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Courses
                  </p>
                  <h3 className="text-2xl font-bold mt-1">
                    {listOfCourses.length}
                  </h3>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Students
                  </p>
                  <h3 className="text-2xl font-bold mt-1">
                    {listOfCourses.reduce(
                      (total, course) => total + (course?.students?.length || 0),
                      0
                    )}
                  </h3>
                </div>
                <div className="p-3 rounded-full bg-green-100">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card className="border-0 shadow-md">
        <CardHeader className="px-6 py-5 border-b">
          <CardTitle className="text-xl font-semibold">
            All Courses
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {listOfCourses && listOfCourses.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6 py-4 font-medium text-muted-foreground">
                      Course
                    </TableHead>
                    <TableHead className="py-4 font-medium text-muted-foreground">
                      Students
                    </TableHead>
                    <TableHead className="pr-6 py-4 text-right font-medium text-muted-foreground">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listOfCourses.map((course) => (
                    <TableRow
                      key={course._id}
                      className="border-t hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="pl-6 py-4 font-medium">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-md bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                            <span className="font-bold text-indigo-600">
                              {course?.title?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold">{course?.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {course?.category || "Uncategorized"}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{course?.students?.length || 0}</span>
                        </div>
                      </TableCell>
                      
                      <TableCell className="pr-6 py-4">
                        <div className="flex justify-end gap-2">
                          <Button
                            onClick={() => {
                              navigate(`/instructor/edit-course/${course?._id}`);
                            }}
                            variant="outline"
                            size="sm"
                            className="h-9 gap-1"
                          >
                            <Edit className="h-4 w-4" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-9 gap-1 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                            onClick={() => handleDelete(course._id)}
                            disabled={isDeleting === course._id}
                          >
                            {isDeleting === course._id ? (
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-destructive border-t-transparent" />
                            ) : (
                              <Delete className="h-4 w-4" />
                            )}
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <BarChart3 className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-1">No courses yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Get started by creating your first course. Share your knowledge with students around the world.
              </p>
              <Button
                onClick={() => {
                  setCurrentEditedCourseId(null);
                  setCourseLandingFormData(courseLandingInitialFormData);
                  setCourseCurriculumFormData(courseCurriculumInitialFormData);
                  navigate("/instructor/create-new-course");
                }}
                className="gap-2"
              >
                <Plus className="h-5 w-5" />
                Create Your First Course
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default InstructorCourses;