"use client";

import BlogModal from "@/components/modals/BlogModal";
import ProjectModal from "@/components/modals/ProjectModal";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const CreatePage = () => {
  const [visibleProject, setVisibleProject] = useState(false);
  const [visibleBlog, setVisibleBlog] = useState(false);

  const openDialogBlog = () => {
    setVisibleBlog(true);
  };
  const openDialogProject = () => {
    setVisibleProject(true);
  };


  // handleCreateBlog 

  const handleCreateBlog = () => {
    alert('slm')
  };

  return (
    <div>
      <h1>ساختن </h1>
      <Button
        onClick={openDialogBlog}
        variant="outline"
        size="sm"
        className="border-blue-600 text-blue-600 hover:bg-blue-50"
      >
        ساخت مقاله
      </Button>

      <Button
        onClick={openDialogProject}
        variant="outline"
        size="sm"
        className="border-blue-600 text-blue-600 hover:bg-blue-50"
      >
        ساخت پروژه
      </Button>

      {visibleProject && (
        <ProjectModal onClose={() => setVisibleProject(false)} />
      )}

      {visibleBlog && (
        <BlogModal
          onClose={() => setVisibleBlog(false)}
          onSubmit={handleCreateBlog}
        />
      )}
    </div>
  );
};

export default CreatePage;
