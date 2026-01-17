

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import {
  analyzeGithub,
  mockAnalyzeGithub,
  parseDocument,
  processExcel,
  isValidGithubUrl,
  formatCurrency,
} from '@/utils/dataIngestion';
import {
  GitHubAnalysisResult,
  DocumentParseResult,
  ExcelAnalysisResult,
  DataIngestionState,
} from '@/types/dataIngestion';

const USE_MOCK_GITHUB = false;


export function useDataIngestion() {

  const [state, setState] = useState<DataIngestionState>({
    github: {
      isAnalyzing: false,
      result: null,
      error: null,
    },
    document: {
      isParsing: false,
      result: null,
      error: null,
    },
    excel: {
      isProcessing: false,
      result: null,
      error: null,
    },
  });




  const analyzeGitHubRepo = useCallback(async (url: string) => {

    if (!isValidGithubUrl(url)) {
      toast.error('Invalid URL', {
        description: 'Please enter a valid GitHub repository URL',
      });
      return;
    }


    setState(prev => ({
      ...prev,
      github: { isAnalyzing: true, result: null, error: null },
    }));

    toast.info('Analyzing Repository', {
      description: 'Fetching data from GitHub...',
    });

    try {

      const analysisFn = USE_MOCK_GITHUB ? mockAnalyzeGithub : analyzeGithub;
      const result = await analysisFn(url);


      setState(prev => ({
        ...prev,
        github: { isAnalyzing: false, result, error: null },
      }));


      toast.success('Analysis Complete', {
        description: `${result.repository} - Quality Score: ${result.qualityScore}/100`,
      });

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';


      setState(prev => ({
        ...prev,
        github: { isAnalyzing: false, result: null, error: errorMessage },
      }));


      toast.error('Analysis Failed', {
        description: errorMessage,
      });

      console.error('[useDataIngestion] GitHub analysis error:', error);
      throw error;
    }
  }, []);


  const clearGitHubAnalysis = useCallback(() => {
    setState(prev => ({
      ...prev,
      github: { isAnalyzing: false, result: null, error: null },
    }));
  }, []);




  const parseDocumentFile = useCallback(async (file: File) => {

    setState(prev => ({
      ...prev,
      document: { isParsing: true, result: null, error: null },
    }));

    toast.info('Parsing Document', {
      description: 'AI is analyzing your document...',
    });

    try {
      const result = await parseDocument(file);


      setState(prev => ({
        ...prev,
        document: { isParsing: false, result, error: null },
      }));


      toast.success('Document Parsed', {
        description: `Valuation: ${formatCurrency(result.valuation)} | Confidence: ${result.confidence}%`,
      });

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';


      setState(prev => ({
        ...prev,
        document: { isParsing: false, result: null, error: errorMessage },
      }));


      toast.error('Parsing Failed', {
        description: errorMessage,
      });

      console.error('[useDataIngestion] Document parsing error:', error);
      throw error;
    }
  }, []);


  const clearDocumentParsing = useCallback(() => {
    setState(prev => ({
      ...prev,
      document: { isParsing: false, result: null, error: null },
    }));
  }, []);




  const processExcelFile = useCallback(async (file: File) => {

    setState(prev => ({
      ...prev,
      excel: { isProcessing: true, result: null, error: null },
    }));

    toast.info('Processing File', {
      description: 'Analyzing Excel data...',
    });

    try {
      const result = await processExcel(file);


      setState(prev => ({
        ...prev,
        excel: { isProcessing: false, result, error: null },
      }));


      toast.success('File Processed', {
        description: result.summary,
      });

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';


      setState(prev => ({
        ...prev,
        excel: { isProcessing: false, result: null, error: errorMessage },
      }));


      toast.error('Processing Failed', {
        description: errorMessage,
      });

      console.error('[useDataIngestion] Excel processing error:', error);
      throw error;
    }
  }, []);


  const clearExcelProcessing = useCallback(() => {
    setState(prev => ({
      ...prev,
      excel: { isProcessing: false, result: null, error: null },
    }));
  }, []);




  const clearAll = useCallback(() => {
    setState({
      github: { isAnalyzing: false, result: null, error: null },
      document: { isParsing: false, result: null, error: null },
      excel: { isProcessing: false, result: null, error: null },
    });
    toast.success('Cleared', { description: 'All results have been cleared' });
  }, []);


  const isLoading = state.github.isAnalyzing ||
    state.document.isParsing ||
    state.excel.isProcessing;


  const getSummary = useCallback(() => {
    const summary: {
      github?: GitHubAnalysisResult;
      document?: DocumentParseResult;
      excel?: ExcelAnalysisResult;
      hasData: boolean;
    } = {
      hasData: false,
    };

    if (state.github.result) {
      summary.github = state.github.result;
      summary.hasData = true;
    }

    if (state.document.result) {
      summary.document = state.document.result;
      summary.hasData = true;
    }

    if (state.excel.result) {
      summary.excel = state.excel.result;
      summary.hasData = true;
    }

    return summary;
  }, [state]);




  const exportAsJSON = useCallback(() => {
    const summary = getSummary();

    if (!summary.hasData) {
      toast.error('No Data', { description: 'No data to export' });
      return;
    }

    const dataStr = JSON.stringify(summary, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `data-ingestion-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);

    toast.success('Exported', { description: 'Data exported as JSON' });
  }, [getSummary]);


  return {

    state,
    isLoading,


    analyzeGitHubRepo,
    clearGitHubAnalysis,
    githubResult: state.github.result,
    githubLoading: state.github.isAnalyzing,
    githubError: state.github.error,


    parseDocumentFile,
    clearDocumentParsing,
    documentResult: state.document.result,
    documentLoading: state.document.isParsing,
    documentError: state.document.error,


    processExcelFile,
    clearExcelProcessing,
    excelResult: state.excel.result,
    excelLoading: state.excel.isProcessing,
    excelError: state.excel.error,


    clearAll,
    getSummary,
    exportAsJSON,
  };
}




