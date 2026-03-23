'use client'

import * as React from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Download, FileText } from 'lucide-react'
import { Button } from '@/components/atoms/action/button'
import { Spinner } from '@/components/atoms/feedback/spinner'

// Required styles for react-pdf
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

// Configuration for pdf.js worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

interface PdfViewerProps {
  url: string
  filename?: string
  className?: string
}

export function PdfViewer({ url, filename = 'documento.pdf', className = '' }: PdfViewerProps) {
  const [numPages, setNumPages] = React.useState<number | null>(null)
  const [pageNumber, setPageNumber] = React.useState(1)
  const [scale, setScale] = React.useState(1.0)

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages)
    setPageNumber(1)
  }

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.25, 3.0))
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.5))

  const handlePrevPage = () => setPageNumber(prev => Math.max(prev - 1, 1))
  const handleNextPage = () => setPageNumber(prev => (numPages ? Math.min(prev + 1, numPages) : prev))

  return (
    <div className={`flex flex-col h-full bg-im-mist/30 rounded-2xl overflow-hidden border border-black/5 shadow-sm ${className}`}>
      
      {/* Toolbar */}
      <div className="bg-white px-4 py-3 border-b border-black/5 flex items-center justify-between gap-3 shrink-0 z-10 shadow-sm">
        
        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleZoomOut}
            disabled={scale <= 0.5}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-im-slate hover:bg-im-mist active:bg-im-mist/80 transition-colors disabled:opacity-40"
            title="Afastar"
          >
            <ZoomOut size={16} />
          </button>
          <span className="text-xs font-bold text-im-navy w-12 text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            disabled={scale >= 3.0}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-im-slate hover:bg-im-mist active:bg-im-mist/80 transition-colors disabled:opacity-40"
            title="Aproximar"
          >
            <ZoomIn size={16} />
          </button>
        </div>

        {/* Pagination Controls */}
        {numPages && numPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={pageNumber <= 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-im-navy hover:bg-im-mist active:bg-im-mist/80 transition-colors disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs font-bold text-im-navy">
              {pageNumber} / {numPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={pageNumber >= numPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-im-navy hover:bg-im-mist active:bg-im-mist/80 transition-colors disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Download Button */}
        <a
          href={url}
          download={filename}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-im-teal text-white text-xs font-bold hover:bg-[#085E53] active:scale-95 transition-all shadow-sm"
        >
          <Download size={14} />
          <span className="hidden sm:inline">Download</span>
        </a>
      </div>

      {/* PDF Container */}
      <div className="flex-1 overflow-auto p-4 flex justify-center items-start">
        <div className="shadow-md rounded-lg overflow-hidden bg-white border border-black/5">
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="flex flex-col items-center justify-center p-20 gap-3">
                <Spinner size="md" color="teal" />
                <span className="text-xs text-im-slate font-medium">Carregando PDF...</span>
              </div>
            }
            error={
              <div className="flex flex-col items-center justify-center p-20 gap-3 text-red-500">
                <FileText size={40} className="text-red-300" />
                <span className="text-xs font-bold">Erro ao carregar o visualizador.</span>
              </div>
            }
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              renderTextLayer={true}
              renderAnnotationLayer={true}
              loading={<div className="w-[300px] h-[400px]" />} // simple placeholder size
            />
          </Document>
        </div>
      </div>
    </div>
  )
}
