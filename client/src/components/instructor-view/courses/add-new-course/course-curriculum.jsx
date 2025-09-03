import { useContext, useRef, useState } from "react";
import MediaProgressbar from "@/components/media-progress-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import VideoPlayer from "@/components/video-player";
import { courseCurriculumInitialFormData } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import {
  mediaBulkUploadService,
  mediaDeleteService,
  mediaUploadService,
} from "@/services";
import { Upload, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function CourseCurriculum() {
  const {
    courseCurriculumFormData,
    setCourseCurriculumFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = useContext(InstructorContext);

  const bulkUploadInputRef = useRef(null);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState("");
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // --- Functions ---

  function handleNewLecture() {
    setCourseCurriculumFormData([
      ...courseCurriculumFormData,
      {
        ...courseCurriculumInitialFormData[0],
        title: ``,
        videoUrl: "",
        public_id: "",
        noteUrl: "",
        note_public_id: "",
      },
    ]);
  }

  // No changes to these functions
  function handleCourseTitleChange(event, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    cpyCourseCurriculumFormData[currentIndex].title = event.target.value;
    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
  }

  function handleFreePreviewChange(currentValue, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    cpyCourseCurriculumFormData[currentIndex].freePreview = currentValue;
    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
  }

  async function handleSingleLectureUpload(event, currentIndex) {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;

    const videoFormData = new FormData();
    videoFormData.append("file", selectedFile);

    try {
      setMediaUploadProgress(true);
      const response = await mediaUploadService(videoFormData, setMediaUploadProgressPercentage);
      if (response.success) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        cpyCourseCurriculumFormData[currentIndex] = {
          ...cpyCourseCurriculumFormData[currentIndex],
          videoUrl: response?.data?.url,
          public_id: response?.data?.public_id,
        };
        setCourseCurriculumFormData(cpyCourseCurriculumFormData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setMediaUploadProgress(false);
    }
  }

  async function handleSingleLectureNoteUpload(event, currentIndex) {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;

    const noteFormData = new FormData();
    noteFormData.append("file", selectedFile);

    try {
      setMediaUploadProgress(true);
      const response = await mediaUploadService(noteFormData, setMediaUploadProgressPercentage);
      if (response.success) {
        let cpyCourseCurriculumFormData = [...courseCurriculumFormData];
        cpyCourseCurriculumFormData[currentIndex] = {
          ...cpyCourseCurriculumFormData[currentIndex],
          noteUrl: response?.data?.url,
          note_public_id: response?.data?.public_id,
        };
        setCourseCurriculumFormData(cpyCourseCurriculumFormData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setMediaUploadProgress(false);
    }
  }

  // --- MODIFIED FUNCTIONS with better error handling ---

  async function updateLectureState(currentIndex, newValues) {
    const cpyCourseCurriculumFormData = [...courseCurriculumFormData];
    cpyCourseCurriculumFormData[currentIndex] = {
      ...cpyCourseCurriculumFormData[currentIndex],
      ...newValues,
    };
    setCourseCurriculumFormData(cpyCourseCurriculumFormData);
  }

  async function deleteMedia(public_id) {
    if (!public_id) return { success: true }; // If no ID, nothing to delete
    try {
      console.log(`Attempting to delete media with public_id: ${public_id}`);
      const response = await mediaDeleteService(public_id);
      if (response?.success) {
        console.log("Media deleted successfully from cloud.");
        return { success: true };
      } else {
        console.error("Failed to delete media. API Response:", response);
        alert("Error: Could not delete the file from the server.");
        return { success: false };
      }
    } catch (error) {
      console.error("An error occurred while deleting media:", error);
      alert("An error occurred. Please check the console for details.");
      return { success: false };
    }
  }

  // handleReplaceVideo and handleDeleteVideo will now behave correctly
  async function handleReplaceVideo(currentIndex) {
    const { public_id } = courseCurriculumFormData[currentIndex];
    const deleteResult = await deleteMedia(public_id);
    if (deleteResult.success) {
      updateLectureState(currentIndex, { videoUrl: "", public_id: "" });
    }
  }

  async function handleDeleteVideo(currentIndex) {
    const { public_id } = courseCurriculumFormData[currentIndex];
    const deleteResult = await deleteMedia(public_id);
    if (deleteResult.success) {
      updateLectureState(currentIndex, { videoUrl: "", public_id: "" });
    }
  }

  // handleReplaceLectureNote and handleDeleteLectureNote will now behave correctly
  async function handleReplaceLectureNote(currentIndex) {
    const { note_public_id } = courseCurriculumFormData[currentIndex];
    const deleteResult = await deleteMedia(note_public_id);
    if (deleteResult.success) {
      updateLectureState(currentIndex, { noteUrl: "", note_public_id: "" });
    }
  }

  async function handleDeleteLectureNote(currentIndex) {
    const { note_public_id } = courseCurriculumFormData[currentIndex];
    const deleteResult = await deleteMedia(note_public_id);
    if (deleteResult.success) {
      updateLectureState(currentIndex, { noteUrl: "", note_public_id: "" });
    }
  }

  // No changes to the functions below
  function handlePreviewPdf(noteUrl) {
    setPdfPreviewUrl(noteUrl);
    setIsPdfModalOpen(true);
  }

  function handleOpenBulkUploadDialog() {
    bulkUploadInputRef.current?.click();
  }

  async function handleDeleteLecture(currentIndex) {
    const { public_id, note_public_id } = courseCurriculumFormData[currentIndex];
    
    // Both will be attempted to be deleted
    await deleteMedia(public_id);
    await deleteMedia(note_public_id);

    const updatedLectures = courseCurriculumFormData.filter((_, index) => index !== currentIndex);
    setCourseCurriculumFormData(updatedLectures.length > 0 ? updatedLectures : courseCurriculumInitialFormData);
  }
  
  // --- JSX / Component Return ---
  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Filling Your Course Content</CardTitle>
      </CardHeader>
      <CardContent>
        <Button className="bg-blue-700" disabled={mediaUploadProgress} onClick={handleNewLecture}>
          Add New Lecture
        </Button>

        {mediaUploadProgress && <MediaProgressbar isMediaUploading={mediaUploadProgress} progress={mediaUploadProgressPercentage} />}
        
        <Dialog open={isPdfModalOpen} onOpenChange={setIsPdfModalOpen}>
          <DialogContent className="max-w-4xl h-[85vh]">
            <DialogHeader>
              <DialogTitle>Course Note Preview</DialogTitle>
            </DialogHeader>
            {pdfPreviewUrl && (
              <iframe 
                src={`https://docs.google.com/gview?url=${encodeURIComponent(pdfPreviewUrl)}&embedded=true`}
                width="100%" height="98%" title="PDF Preview" style={{ border: "none" }}
              />
            )}
          </DialogContent>
        </Dialog>

        <div className="mt-4 space-y-4">
          {courseCurriculumFormData.map((curriculumItem, index) => (
            <div className="border p-5 rounded-md" key={index}>
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex gap-5 items-center flex-wrap">
                  <h3 className="font-semibold">Lecture {index + 1}</h3>
                  <Input name={`title-${index + 1}`} placeholder="Enter lecture title" className="max-w-96" onChange={(event) => handleCourseTitleChange(event, index)} value={curriculumItem?.title} />
                  <div className="flex items-center space-x-2">
                    <Switch onCheckedChange={(value) => handleFreePreviewChange(value, index)} checked={curriculumItem?.freePreview} id={`freePreview-${index + 1}`} />
                    <Label htmlFor={`freePreview-${index + 1}`}>Free Preview</Label>
                  </div>
                </div>
                <Button variant="destructive" size="icon" onClick={() => handleDeleteLecture(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Video Upload Section */}
              <div className="mt-6">
                <Label className="mb-2 block font-medium">Lecture Video</Label>
                {curriculumItem?.videoUrl ? (
                  <div className="flex gap-3 items-center">
                    <VideoPlayer url={curriculumItem?.videoUrl} width="450px" height="200px" />
                    <div className="flex flex-col gap-2">
                      <Button onClick={() => handleReplaceVideo(index)} className="bg-blue-700">Replace</Button>
                      <Button onClick={() => handleDeleteVideo(index)} className="bg-sky-900">Delete Video</Button>
                    </div>
                  </div>
                ) : (
                  <Input type="file" accept="video/*" onChange={(event) => handleSingleLectureUpload(event, index)} className="mb-4" />
                )}
              </div>

              {/* Lecture Note Upload Section */}
              <div className="mt-6">
                <Label className="mb-2 block font-medium">Lecture Note (PDF, DOC, etc.)</Label>
                {curriculumItem?.noteUrl ? (
                  <div className="flex gap-4 items-center flex-wrap">
                    <Button
                      variant="link" className="p-0 h-auto text-blue-600 underline font-semibold"
                      onClick={() => handlePreviewPdf(curriculumItem.noteUrl)}
                    >
                      View Lecture Note
                    </Button>
                    <Button onClick={() => handleReplaceLectureNote(index)} className="bg-blue-700">
                      Replace
                    </Button>
                    <Button onClick={() => handleDeleteLectureNote(index)} className="bg-sky-900">
                      Delete Note
                    </Button>
                  </div>
                ) : (
                  <Input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(event) => handleSingleLectureNoteUpload(event, index)} className="mb-4" />
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default CourseCurriculum;