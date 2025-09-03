import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { filterOptions, sortOptions } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import {
  checkCoursePurchaseInfoService,
  fetchStudentViewCourseListService,
} from "@/services";
import { 
  ArrowUpDownIcon, 
  FilterIcon, 
  StarIcon, 
  ClockIcon,
  PlayCircleIcon,
  BarChart3Icon,
  XIcon,
  SearchIcon
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function createSearchParamsHelper(filterParams) {
  const queryParams = [];
  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",");
      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }
  return queryParams.join("&");
}

function StudentViewCoursesPage() {
  const [sort, setSort] = useState("price-lowtohigh");
  const [filters, setFilters] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    studentViewCoursesList,
    setStudentViewCoursesList,
    loadingState,
    setLoadingState,
  } = useContext(StudentContext);
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);

  function handleFilterOnChange(getSectionId, getCurrentOption) {
    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);

    if (indexOfCurrentSection === -1) {
      cpyFilters[getSectionId] = [getCurrentOption.id];
    } else {
      const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(
        getCurrentOption.id
      );
      if (indexOfCurrentOption === -1) {
        cpyFilters[getSectionId].push(getCurrentOption.id);
      } else {
        cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);
      }
    }
    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }

  function clearFilters() {
    setFilters({});
    sessionStorage.removeItem("filters");
  }

  async function fetchAllStudentViewCourses(filters, sort) {
    const query = new URLSearchParams({ ...filters, sortBy: sort });
    const response = await fetchStudentViewCourseListService(query);
    if (response?.success) {
      setStudentViewCoursesList(response?.data);
      setLoadingState(false);
    }
  }

  function handleCourseNavigate(getCurrentCourseId) {
    navigate(`/course/details/${getCurrentCourseId}`);
  }

  // Calculate active filters count
  useEffect(() => {
    let count = 0;
    Object.values(filters).forEach(filterArray => {
      count += filterArray.length;
    });
    setActiveFiltersCount(count);
  }, [filters]);

  useEffect(() => {
    const buildQueryStringForFilters = createSearchParamsHelper(filters);
    setSearchParams(new URLSearchParams(buildQueryStringForFilters));
  }, [filters]);

  useEffect(() => {
    setSort("price-lowtohigh");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, []);

  useEffect(() => {
    if (filters !== null && sort !== null)
      fetchAllStudentViewCourses(filters, sort);
  }, [filters, sort]);

  useEffect(() => {
    return () => {
      sessionStorage.removeItem("filters");
    };
  }, []);

  useEffect(() => {
    async function checkPurchasedCourses() {
      if (studentViewCoursesList.length > 0 && auth?.user?._id) {
        const purchased = [];
        for (const course of studentViewCoursesList) {
          const response = await checkCoursePurchaseInfoService(
            course._id,
            auth.user._id
          );
          if (response?.success && response?.data) {
            purchased.push(course._id);
          }
        }
        setPurchasedCourses(purchased);
      }
    }
    checkPurchasedCourses();
  }, [studentViewCoursesList, auth]);

  // Filter courses based on search query
  const filteredCourses = studentViewCoursesList.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Courses</h1>
          <p className="text-gray-600">Find the perfect course to advance your skills</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search courses, instructors..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="md:hidden flex items-center gap-2"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <FilterIcon className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>Sort</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                  {sortOptions.map((option) => (
                    <DropdownMenuRadioItem 
                      key={option.value} 
                      value={option.value}
                      className="flex items-center gap-2"
                    >
                      {option.icon && <option.icon className="h-4 w-4" />}
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Filters Overlay */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-50 lg:hidden">
            <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-xl overflow-y-auto">
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button variant="ghost" size="icon" onClick={() => setMobileFiltersOpen(false)}>
                  <XIcon className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-4 space-y-6">
                {Object.keys(filterOptions).map((ketItem) => (
                  <div key={ketItem} className="border-b pb-4 last:border-b-0">
                    <h3 className="font-bold mb-3 text-gray-800">{ketItem.toUpperCase()}</h3>
                    <div className="grid gap-2 mt-2">
                      {filterOptions[ketItem].map((option) => (
                        <Label
                          key={option.id}
                          className="flex font-medium items-center gap-3 py-1"
                        >
                          <Checkbox
                            checked={
                              filters &&
                              Object.keys(filters).length > 0 &&
                              filters[ketItem] &&
                              filters[ketItem].indexOf(option.id) > -1
                            }
                            onCheckedChange={() =>
                              handleFilterOnChange(ketItem, option)
                            }
                          />
                          {option.label}
                        </Label>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="sticky bottom-0 bg-white pt-4 border-t">
                  <Button className="w-full" onClick={() => setMobileFiltersOpen(false)}>
                    Apply Filters
                  </Button>
                  {activeFiltersCount > 0 && (
                    <Button variant="outline" className="w-full mt-2" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="lg:col-span-1 hidden lg:block">
            <Card className="sticky top-24 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">Filters</h2>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                )}
              </div>
              <CardContent className="p-4 space-y-6">
                {Object.keys(filterOptions).map((ketItem) => (
                  <div key={ketItem} className="border-b pb-4 last:border-b-0">
                    <h3 className="font-bold mb-3 text-gray-800">{ketItem.toUpperCase()}</h3>
                    <div className="grid gap-2 mt-2">
                      {filterOptions[ketItem].map((option) => (
                        <Label
                          key={option.id}
                          className="flex font-medium items-center gap-3 py-1"
                        >
                          <Checkbox
                            checked={
                              filters &&
                              Object.keys(filters).length > 0 &&
                              filters[ketItem] &&
                              filters[ketItem].indexOf(option.id) > -1
                            }
                            onCheckedChange={() =>
                              handleFilterOnChange(ketItem, option)
                            }
                          />
                          {option.label}
                        </Label>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Course List */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-gray-600">
                Showing {filteredCourses.length} of {studentViewCoursesList.length} courses
              </span>
              
              {activeFiltersCount > 0 && (
                <div className="hidden md:flex items-center gap-2">
                  <span className="text-sm text-gray-600">{activeFiltersCount} active filters</span>
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                </div>
              )}
            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCourses.map((courseItem) => (
                  <Card 
                    key={courseItem._id}
                    className="overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border-0"
                    onClick={() => handleCourseNavigate(courseItem._id)}
                  >
                    <div className="relative">
                      <img
                        src={courseItem.image}
                        alt={courseItem.title}
                        className="w-full h-48 object-cover"
                      />
                      {purchasedCourses.includes(courseItem._id) && (
                        <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          Purchased
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent h-16" />
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg font-bold line-clamp-2 mb-2">
                          {courseItem.title}
                        </CardTitle>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">
                        By <span className="font-medium">{courseItem.instructorName}</span>
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <PlayCircleIcon className="h-4 w-4" />
                          <span>{courseItem.curriculum?.length || 0} lessons</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ClockIcon className="h-4 w-4" />
                          <span>{courseItem.level}</span>
                        </div>
                      </div>

                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : loadingState ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden border-0">
                    <Skeleton className="w-full h-48 rounded-none" />
                    <CardContent className="p-4">
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2 mb-3" />
                      <div className="flex gap-4 mb-4">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-6 w-1/4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BarChart3Icon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your search or filter criteria
                </p>
                {activeFiltersCount > 0 && (
                  <Button onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentViewCoursesPage;