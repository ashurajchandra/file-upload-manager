import Progress from "../progressBar/ProgressBar";

const formatSize = (size) => {
  return (size / 1024 / 1024).toFixed(2) + " MB";
};

const FileItem = ({ file, onResume, onCancel, onPause }) => {
  const { id, progress, error, file: rawFile, status } = file;

  const isUploading = status === "uploading";
  const isPaused = status === "paused";
  const isQueued = status === "queued";
  const isSuccess = status === "success";
  const isCancelled = status === "cancelled";

  return (
    <div className="file-item-wrapper">
      <div className="file-item-container">
        <p>{rawFile.name}</p>
        <p>{formatSize(rawFile.size)}</p>
      </div>

      <Progress value={progress} status={status} />

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Actions */}
      <div>
        {isUploading && (
          <button onClick={() => onPause(id)}>Pause</button>
        )}

        {isPaused && (
          <button onClick={() => onResume(id)}>Resume</button>
        )}

        {(isUploading || isPaused || isQueued) && (
          <button onClick={() => onCancel(id)}>Cancel</button>
        )}

        {(isSuccess || isCancelled) && (
          <span style={{ fontSize: "12px", color: "#666" }}>
            Completed
          </span>
        )}
      </div>
    </div>
  );
};

export default FileItem;