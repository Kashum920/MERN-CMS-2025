import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import VideoPlayer from "@/components/video-player";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import {
  checkCoursePurchaseInfoService,
  createPaymentService,
  fetchStudentViewCourseDetailsService,
} from "@/services";
import { CheckCircle, Globe, Lock, PlayCircle, Star, Users, Clock, Award } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function StudentViewCourseDetailsPage() {
  const {
    studentViewCourseDetails,
    setStudentViewCourseDetails,
    currentCourseDetailsId,
    setCurrentCourseDetailsId,
    loadingState,
    setLoadingState,
  } = useContext(StudentContext);

  const { auth } = useContext(AuthContext);

  const [displayCurrentVideoFreePreview, setDisplayCurrentVideoFreePreview] =
    useState(null);
  const [showFreePreviewDialog, setShowFreePreviewDialog] = useState(false);
  const [approvalUrl, setApprovalUrl] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  async function fetchStudentViewCourseDetails() {
    const response = await fetchStudentViewCourseDetailsService(
      currentCourseDetailsId
    );

    if (response?.success) {
      setStudentViewCourseDetails(response?.data);
      setLoadingState(false);
    } else {
      setStudentViewCourseDetails(null);
      setLoadingState(false);
    }
  }

  function handleSetFreePreview(getCurrentVideoInfo) {
    setDisplayCurrentVideoFreePreview(getCurrentVideoInfo?.videoUrl);
  }

  async function handleCreatePayment() {
    const paymentPayload = {
      userId: auth?.user?._id,
      userName: auth?.user?.userName,
      userEmail: auth?.user?.userEmail,
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "initiated",
      orderDate: new Date(),
      paymentId: "",
      payerId: "",
      instructorId: studentViewCourseDetails?.instructorId,
      instructorName: studentViewCourseDetails?.instructorName,
      courseImage: studentViewCourseDetails?.image,
      courseTitle: studentViewCourseDetails?.title,
      courseId: studentViewCourseDetails?._id,
      coursePricing: studentViewCourseDetails?.pricing,
    };

    const response = await createPaymentService(paymentPayload);

    if (response.success) {
      sessionStorage.setItem(
        "currentOrderId",
        JSON.stringify(response?.data?.orderId)
      );
      setApprovalUrl(response?.data?.approveUrl);
    }
  }

  useEffect(() => {
    if (displayCurrentVideoFreePreview !== null) setShowFreePreviewDialog(true);
  }, [displayCurrentVideoFreePreview]);

  useEffect(() => {
    if (currentCourseDetailsId !== null) fetchStudentViewCourseDetails();
  }, [currentCourseDetailsId]);

  useEffect(() => {
    if (id) setCurrentCourseDetailsId(id);
  }, [id]);

  useEffect(() => {
    if (!location.pathname.includes("course/details"))
      setStudentViewCourseDetails(null),
        setCurrentCourseDetailsId(null);
  }, [location.pathname]);

  if (loadingState) return (
    <div className="max-w-7xl mx-auto p-6">
      <Skeleton className="h-10 w-3/4 mb-4" />
      <Skeleton className="h-6 w-1/2 mb-8" />
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow space-y-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
        <div className="w-full lg:w-96">
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    </div>
  );

  if (approvalUrl !== "") {
    window.location.href = approvalUrl;
  }

  const getIndexOfFreePreviewUrl =
    studentViewCourseDetails !== null
      ? studentViewCourseDetails?.curriculum?.findIndex(
          (item) => item.freePreview
        )
      : -1;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-8 rounded-2xl mb-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-4">
          {studentViewCourseDetails?.title}
        </h1>
        <p className="text-xl mb-6 opacity-90">{studentViewCourseDetails?.subtitle}</p>
        
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center">
            <Star className="h-5 w-5 text-yellow-300 mr-2" />
            <span>4.8 (1,245 reviews)</span>
          </div>
          <div className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            <span>12,458 students</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-5 w-5 mr-2" />
            <span>15 hours total</span>
          </div>
          <div className="flex items-center">
            <Award className="h-5 w-5 mr-2" />
            <span>Certificate of completion</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <main className="flex-grow space-y-8">
          <Card className="rounded-2xl shadow-md border-0">
            <CardHeader className="bg-gray-50 rounded-t-2xl">
              <CardTitle className="text-2xl flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                What you'll learn
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {studentViewCourseDetails?.objectives
                  .split(",")
                  .map((objective, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="mr-3 h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{objective}</span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card className="rounded-2xl shadow-md border-0">
            <CardHeader className="bg-gray-50 rounded-t-2xl">
              <CardTitle className="text-2xl">Course Description</CardTitle>
            </CardHeader>
            <CardContent className="p-6 prose max-w-none text-gray-700">
              {studentViewCourseDetails?.description}
            </CardContent>
          </Card>
          
          <Card className="rounded-2xl shadow-md border-0">
            <CardHeader className="bg-gray-50 rounded-t-2xl">
              <CardTitle className="text-2xl">Course Curriculum</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {studentViewCourseDetails?.curriculum?.map(
                  (curriculumItem, index) => (
                    <div
                      key={index}
                      className={`flex items-center p-4 rounded-lg ${
                        curriculumItem?.freePreview
                          ? "cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors"
                          : "bg-gray-50"
                      }`}
                      onClick={
                        curriculumItem?.freePreview
                          ? () => handleSetFreePreview(curriculumItem)
                          : null
                      }
                    >
                      {curriculumItem?.freePreview ? (
                        <PlayCircle className="mr-4 h-5 w-5 text-blue-600" />
                      ) : (
                        <Lock className="mr-4 h-5 w-5 text-gray-400" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{curriculumItem?.title}</p>
                        {curriculumItem?.freePreview && (
                          <p className="text-sm text-blue-600">Free preview</p>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        10 min
                      </div>
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </main>
        
        <aside className="w-full lg:w-96">
          <Card className="rounded-2xl shadow-lg border-0 sticky top-6">
            <div className="aspect-video">
              <VideoPlayer
                url={
                  getIndexOfFreePreviewUrl !== -1
                    ? studentViewCourseDetails?.curriculum[
                        getIndexOfFreePreviewUrl
                      ].videoUrl
                    : ""
                }
                width="100%"
                height="100%"
              />
            </div>

          </Card>
        </aside>
      </div>
      
      <Dialog
        open={showFreePreviewDialog}
        onOpenChange={() => {
          setShowFreePreviewDialog(false);
          setDisplayCurrentVideoFreePreview(null);
        }}
      >
        <DialogContent className="max-w-4xl rounded-2xl">
          <DialogHeader className="pb-4">
            <DialogTitle className="text-2xl">Course Preview</DialogTitle>
          </DialogHeader>
          <div className="aspect-video rounded-xl overflow-hidden">
            <VideoPlayer
              url={displayCurrentVideoFreePreview}
              width="100%"
              height="100%"
            />
          </div>
          <div className="py-4">
            <h4 className="font-semibold mb-3">Free Preview Videos</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {studentViewCourseDetails?.curriculum
                ?.filter((item) => item.freePreview)
                .map((filteredItem, index) => (
                  <div
                    key={index}
                    onClick={() => handleSetFreePreview(filteredItem)}
                    className="cursor-pointer p-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center"
                  >
                    <PlayCircle className="h-4 w-4 mr-3 text-blue-600" />
                    <span className="font-medium">{filteredItem?.title}</span>
                    <span className="ml-auto text-sm text-gray-500">10 min</span>
                  </div>
                ))}
            </div>
          </div>
          <DialogFooter className="sm:justify-start pt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" className="rounded-lg">
                Close Preview
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default StudentViewCourseDetailsPage;