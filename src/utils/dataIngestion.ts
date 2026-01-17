

import {
  GitHubAnalysisResult,
  GitHubLanguage,
  DocumentParseResult,
  ExcelAnalysisResult
} from '@/types/dataIngestion';
import * as XLSX from 'xlsx';




export async function analyzeGithub(url: string): Promise<GitHubAnalysisResult> {

  const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
  if (!match) {
    throw new Error('Invalid GitHub URL format. Use: https://github.com/owner/repo');
  }

  const [, owner, repo] = match;
  const cleanRepo = repo.replace(/\.git$/, '');

  try {

    const repoResponse = await fetch(`https://api.github.com/repos/${owner}/${cleanRepo}`);

    if (!repoResponse.ok) {
      if (repoResponse.status === 404) {
        throw new Error('Repository not found. Make sure it\'s public.');
      }
      throw new Error(`GitHub API error: ${repoResponse.status}`);
    }

    const repoData = await repoResponse.json();


    const languagesResponse = await fetch(repoData.languages_url);
    const languagesData = await languagesResponse.json();


    const languages = processLanguages(languagesData);


    const hasReadme = await checkReadme(owner, cleanRepo);


    const qualityScore = calculateQualityScore(
      repoData.stargazers_count,
      repoData.open_issues_count,
      repoData.forks_count
    );

    const result: GitHubAnalysisResult = {
      repository: `${owner}/${cleanRepo}`,
      owner,
      name: cleanRepo,
      description: repoData.description,
      languages,
      hasReadme,
      qualityScore,
      stars: repoData.stargazers_count,
      forks: repoData.forks_count,
      openIssues: repoData.open_issues_count,
      lastUpdate: repoData.updated_at,
      license: repoData.license?.name || null,
      url: repoData.html_url,
      createdAt: repoData.created_at,
      analyzedAt: new Date().toISOString(),
    };

    return result;
  } catch (error) {

    throw error;
  }
}


function processLanguages(languagesData: Record<string, number>): GitHubLanguage[] {
  const total = Object.values(languagesData).reduce((sum, bytes) => sum + bytes, 0);

  const languagesArray = Object.entries(languagesData)
    .map(([name, bytes]) => ({
      name,
      percentage: Math.round((bytes / total) * 100),
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3);

  return languagesArray;
}


function getLanguageColor(language: string): string {
  const colors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
    C: '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    Swift: '#F05138',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    Dockerfile: '#384d54',
  };
  return colors[language] || '#8257e5';
}


async function checkReadme(owner: string, repo: string): Promise<boolean> {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`);
    return response.ok;
  } catch {
    return false;
  }
}


function calculateQualityScore(stars: number, openIssues: number, forks: number): number {

  let score = 0;

  if (stars > 0) {

    score += Math.min(50, Math.log10(stars + 1) * 10);
  }


  if (forks > 0) {
    score += Math.min(25, Math.log10(forks + 1) * 5);
  }


  if (stars > 0) {
    const issueRatio = openIssues / (stars + 1);
    score += Math.max(0, 25 - issueRatio * 100);
  } else {
    score += 10;
  }

  return Math.round(Math.min(100, Math.max(0, score)));
}




export async function mockAnalyzeGithub(url: string): Promise<GitHubAnalysisResult> {


  const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
  if (!match) {
    throw new Error('Invalid GitHub URL format');
  }

  const [, owner, repo] = match;


  const mockLanguages: GitHubLanguage[] = [
    { name: 'TypeScript', percentage: 65, color: '#3178c6' },
    { name: 'JavaScript', percentage: 25, color: '#f1e05a' },
    { name: 'CSS', percentage: 10, color: '#563d7c' },
  ];

  return {
    repository: `${owner}/${repo}`,
    owner,
    name: repo.replace(/\.git$/, ''),
    description: 'A modern web application built with React and TypeScript',
    languages: mockLanguages,
    hasReadme: true,
    qualityScore: Math.floor(Math.random() * 30) + 70,
    stars: Math.floor(Math.random() * 10000) + 1000,
    forks: Math.floor(Math.random() * 1000) + 100,
    openIssues: Math.floor(Math.random() * 50) + 5,
    lastUpdate: new Date().toISOString(),
    license: 'MIT',
    url,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    analyzedAt: new Date().toISOString(),
  };
}




export async function parseDocument(file: File): Promise<DocumentParseResult> {

  if (!file.type.includes('pdf')) {
    throw new Error('Only PDF files are supported');
  }

  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(`File size exceeds limit. Maximum: ${maxSize / 1024 / 1024}MB`);
  }




  const result: DocumentParseResult = {
    valuation: generateMockValuation(),
    marketSize: generateMockMarketSize(),
    burnRate: generateMockBurnRate(),
    fileName: file.name,
    fileSize: file.size,
    parsedAt: new Date().toISOString(),
    confidence: Math.floor(Math.random() * 20) + 80,
  };

  return result;
}


function generateMockValuation(): number {
  const base = Math.random() * 49900000 + 100000;
  return Math.round(base / 100000) * 100000;
}


function generateMockMarketSize(): number {
  const base = Math.random() * 99999000000 + 1000000;
  return Math.round(base / 1000000) * 1000000;
}


function generateMockBurnRate(): number {
  const base = Math.random() * 495000 + 5000;
  return Math.round(base / 1000) * 1000;
}




export async function processExcel(file: File): Promise<ExcelAnalysisResult> {

  const validTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
  ];

  if (!validTypes.some(type => file.type.includes(type)) &&
    !file.name.match(/\.(xlsx|xls|csv)$/i)) {
    throw new Error('Only Excel (.xlsx, .xls) and CSV files are supported');
  }


  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(`File size exceeds limit. Maximum: ${maxSize / 1024 / 1024}MB`);
  }


  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });


  const sheets = workbook.SheetNames;


  const firstSheet = workbook.Sheets[sheets[0]];
  const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 }) as any[][];


  const totalRows = jsonData.length;
  const totalColumns = jsonData[0]?.length || 0;


  const revenueData = extractRevenueData(jsonData);
  const userData = extractUserData(jsonData);


  const summary = generateExcelSummary(revenueData, userData);

  const result: ExcelAnalysisResult = {
    fileName: file.name,
    sheets,
    totalRows,
    totalColumns,
    revenueData,
    userData,
    summary,
    analyzedAt: new Date().toISOString(),
  };

  return result;
}


function extractRevenueData(data: any[][]): { month: string; revenue: number }[] | undefined {

  const headers = data[0]?.map(h => String(h).toLowerCase()) || [];
  const monthCol = headers.findIndex(h => h.includes('month') || h.includes('date'));
  const revenueCol = headers.findIndex(h =>
    h.includes('revenue') || h.includes('income') || h.includes('sales')
  );

  if (monthCol === -1 || revenueCol === -1) return undefined;

  const result = data.slice(1, 13).map(row => ({
    month: String(row[monthCol] || ''),
    revenue: Number(row[revenueCol]) || 0,
  })).filter(item => item.month && item.revenue > 0);

  return result.length > 0 ? result : undefined;
}


function extractUserData(data: any[][]): { month: string; users: number }[] | undefined {
  const headers = data[0]?.map(h => String(h).toLowerCase()) || [];
  const monthCol = headers.findIndex(h => h.includes('month') || h.includes('date'));
  const userCol = headers.findIndex(h =>
    h.includes('user') || h.includes('customer') || h.includes('subscriber')
  );

  if (monthCol === -1 || userCol === -1) return undefined;

  const result = data.slice(1, 13).map(row => ({
    month: String(row[monthCol] || ''),
    users: Number(row[userCol]) || 0,
  })).filter(item => item.month && item.users > 0);

  return result.length > 0 ? result : undefined;
}


function generateExcelSummary(
  revenueData?: { month: string; revenue: number }[],
  userData?: { month: string; users: number }[]
): string {
  const parts: string[] = [];

  if (revenueData && revenueData.length > 1) {
    const firstRevenue = revenueData[0].revenue;
    const lastRevenue = revenueData[revenueData.length - 1].revenue;
    const growth = ((lastRevenue - firstRevenue) / firstRevenue) * 100;
    parts.push(`Revenue growth: ${growth.toFixed(1)}%`);
  }

  if (userData && userData.length > 1) {
    const firstUsers = userData[0].users;
    const lastUsers = userData[userData.length - 1].users;
    const growth = ((lastUsers - firstUsers) / firstUsers) * 100;
    parts.push(`User growth: ${growth.toFixed(1)}%`);
  }

  return parts.join(' | ') || 'Data extracted successfully';
}




export function formatCurrency(value: number): string {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
}


export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}


export function isValidGithubUrl(url: string): boolean {
  const pattern = /^https?:\/\/(www\.)?github\.com\/[^\/]+\/[^\/]+\/?$/;
  return pattern.test(url);
}
