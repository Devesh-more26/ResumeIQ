
import { useState } from "react";

export default function UploadResume() {

    const [file, setFile] = useState(null);
    const [uploadId, setUploadId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState("");
    const [message, setMessage] = useState("");

    // Select resume
    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        setFile(selectedFile);
        setUploadId(null);
        setAnalysis("");
        setMessage("");
    };

    // Upload resume
    const handleUpload = async () => {

        if (!file) {
            setMessage("Please select a resume.");
            return;
        }

        const formData = new FormData();

        formData.append("file", file);

        setLoading(true);
        setMessage("");

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/resume/upload/",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Upload failed");
            }

            setUploadId(data.upload_id);
            setMessage("Resume uploaded successfully!");

        } catch (error) {

            setMessage(error.message);

        } finally {

            setLoading(false);

        }
    };

    // Analyze resume using AI
    const handleAnalyze = async () => {

        if (!uploadId) return;

        setAnalyzing(true);
        setAnalysis("");
        setMessage("");

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/resume/analyze/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        upload_id: uploadId
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Analysis failed");
            }

            setAnalysis(data.analysis);

        } catch (error) {

            setMessage(error.message);

        } finally {

            setAnalyzing(false);

        }
    };

    return (

        <div className="h-[500px] bg-gray-100
                        flex justify-center items-center p-5">

            <div className="bg-white w-full max-w-2xl
                            rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-gray-800">
                    AI Resume Analyzer
                </h1>

                <p className="text-gray-500 mt-2">
                    Upload your resume and get AI-powered feedback.
                </p>

                {/* File Upload */}

                <div className="mt-8">

                    <label
                        className="border-2 border-dashed
                        border-gray-300 rounded-xl p-10
                        flex flex-col items-center
                        cursor-pointer hover:border-blue-500
                        transition"
                    >

                        <span className="text-5xl">📄</span>

                        <p className="mt-4 font-semibold text-gray-700">
                            Click to browse your resume
                        </p>

                        <p className="text-sm text-gray-400 mt-2">
                            PDF or DOCX (Maximum 5 MB)
                        </p>

                        <input
                            type="file"
                            accept=".pdf,.docx"
                            onChange={handleFileChange}
                            className="hidden"
                        />

                    </label>

                </div>

                {/* Selected File */}

                {file && (

                    <div className="mt-5 p-4 bg-gray-50
                                    rounded-lg flex justify-between
                                    items-center">

                        <div>
                            <p className="font-medium text-gray-800">
                                {file.name}
                            </p>

                            <p className="text-sm text-gray-500">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                        </div>

                        {/* <span>📎</span> */}
                        <button
                            className="w-[90px] h-[40px] rounded-2xl text-white bg-red-400 hover:bg-red-500"
                            onClick={() => setFile(null)}
                        >Remove</button>

                    </div>

                )}

                {/* Upload Button */}

                {!uploadId && (

                    <button
                        onClick={handleUpload}
                        disabled={!file || loading}
                        className="w-full mt-6 py-3
                        bg-blue-600 text-white rounded-lg
                        font-semibold hover:bg-blue-700
                        disabled:bg-gray-400 transition"
                    >

                        {loading ? "Uploading..." : "Upload Resume"}

                    </button>

                )}

                {/* Analyze Button */}

                {uploadId && (

                    <div className="mt-6">

                        <p className="text-green-600 text-sm mb-3">
                            ✓ Resume uploaded successfully!
                        </p>

                        <button
                            onClick={handleAnalyze}
                            disabled={analyzing}
                            className="w-full py-3 bg-purple-600
                            text-white rounded-lg font-semibold
                            hover:bg-purple-700
                            disabled:bg-gray-400 transition"
                        >

                            {analyzing
                                ? "Analyzing Resume..."
                                : "✨ Analyze Resume"
                            }

                        </button>

                    </div>

                )}

                {/* Messages */}

                {message && (

                    <p className="mt-4 text-center text-sm text-gray-600">
                        {message}
                    </p>

                )}

                {/* AI Results */}

                {analysis && (

                    <div className="mt-8 p-6 bg-gray-50
                                    border rounded-xl">

                        <h2 className="text-2xl font-bold text-gray-800">
                            AI Analysis Results
                        </h2>

                        <div className="mt-5 whitespace-pre-wrap
                                        text-gray-700 leading-7">
                            {analysis}
                        </div>

                    </div>

                )}

            </div>

        </div>

    );
}
