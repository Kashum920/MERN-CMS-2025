import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, Users, TrendingUp, BookOpen, ChevronRight, Search } from "lucide-react";
import { AuthContext } from "@/context/auth-context";
import { useState, useEffect } from "react";

function InstructorDashboard({ listOfCourses }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  
  function calculateTotalStudentsAndProfit() {
    const { totalStudents, totalProfit, studentList } = listOfCourses.reduce(
      (acc, course) => {
        const studentCount = course.students.length;
        acc.totalStudents += studentCount;
        acc.totalProfit += course.pricing * studentCount;

        course.students.forEach((student) => {
          acc.studentList.push({
            courseTitle: course.title,
            studentName: student.studentName,
            studentEmail: student.studentEmail,
          });
        });

        return acc;
      },
      {
        totalStudents: 0,
        totalProfit: 0,
        studentList: [],
      }
    );

    return {
      totalProfit,
      totalStudents,
      studentList,
    };
  }

  const { totalProfit, totalStudents, studentList } = calculateTotalStudentsAndProfit();
  
  useEffect(() => {
    if (searchTerm) {
      const filtered = studentList.filter(
        student => 
          student.courseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(studentList);
    }
  }, [searchTerm, studentList]);

  const stats = [
    {
      icon: Users,
      label: "Total Students",
      value: totalStudents,
      change: "+12% from last month",
      trend: "up",
    },
    {
      icon: BookOpen,
      label: "Total Courses",
      value: listOfCourses.length,
      change: "+2 new courses",
      trend: "neutral",
    },
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Academic Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your teaching overview.</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search students..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <Card key={index} className="bg-white border-0 shadow-sm rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium text-gray-600">
                {item.label}
              </CardTitle>
              <div className={`p-2 rounded-lg ${index === 0 ? 'bg-blue-100' : index === 1 ? 'bg-green-100' : 'bg-purple-100'}`}>
                <item.icon className={`h-5 w-5 ${index === 0 ? 'text-blue-600' : index === 1 ? 'text-green-600' : 'text-purple-600'}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{item.value}</div>
              <p className={`text-xs mt-2 flex items-center ${item.trend === 'up' ? 'text-green-600' : item.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                {item.trend === 'up' && <TrendingUp className="h-3 w-3 mr-1" />}
                {item.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-white border-0 shadow-sm rounded-xl overflow-hidden">
        <CardHeader className="border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <CardTitle className="text-xl font-semibold text-gray-900">Students List</CardTitle>
            <span className="text-sm text-gray-500 mt-2 md:mt-0">
              {filteredStudents.length} {filteredStudents.length === 1 ? 'student' : 'students'}
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="w-full">
              <TableHeader className="bg-gray-50">
                <TableRow className="border-b border-gray-100">
                  <TableHead className="py-3 text-gray-600 font-medium">Course Name</TableHead>
                  <TableHead className="py-3 text-gray-600 font-medium">Student Name</TableHead>
                  <TableHead className="py-3 text-gray-600 font-medium">Student Email</TableHead>
                  <TableHead className="py-3 text-right text-gray-600 font-medium">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((studentItem, index) => (
                    <TableRow key={index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                      <TableCell className="py-4 font-medium text-gray-900">
                        {studentItem.courseTitle}
                      </TableCell>
                      <TableCell className="py-4 text-gray-900">{studentItem.studentName}</TableCell>
                      <TableCell className="py-4 text-gray-600">{studentItem.studentEmail}</TableCell>
                      <TableCell className="py-4 text-right">
                        <button className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium">
                          View details <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="py-8 text-center text-gray-500">
                      No students found matching your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default InstructorDashboard;