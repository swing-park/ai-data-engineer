"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Upload,
  Link,
  HardDrive,
  FileText,
  BarChart3,
  Type,
  Mic,
  ImageIcon,
  Video,
  Map,
  MoreHorizontal,
  CheckCircle,
  Sparkles,
  Brain,
  Zap,
  Target,
  Home,
  Plus,
  Search,
  HelpCircle,
  Download,
  Eye,
  Share2,
  RefreshCw,
  TrendingUp,
  PieChart,
  Activity,
  Users,
  Clock,
} from "lucide-react"

export default function InnoPick() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDataSource, setSelectedDataSource] = useState("")
  const [uploadedFile, setUploadedFile] = useState("")
  const [uploadedFileName, setUploadedFileName] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [selectedFormat, setSelectedFormat] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // 로딩 시뮬레이션
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsLoading(false)
            setCurrentStep(4)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 500)

      return () => clearInterval(interval)
    }
  }, [isLoading])

  // 파일 업로드 핸들러
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file.name)
      setUploadedFileName(file.name)
      setCurrentStep(3)
    }
  }

  // 가공 시작 핸들러
  const handleStartProcessing = () => {
    setIsLoading(true)
    setLoadingProgress(0)
  }

  // 데이터 가공 유형과 형식 매핑
  const dataProcessingOptions = [
    {
      type: "통계",
      icon: <BarChart3 className="w-8 h-8" />,
      formats: ["XLS", "CSV", "JSON"],
      aiModel: "통계 분석 AI",
      description: "데이터 패턴 분석 및 통계적 인사이트 도출",
      features: ["기술통계 분석", "상관관계 분석", "회귀분석", "시계열 분석"],
      color: "blue",
    },
    {
      type: "문자",
      icon: <Type className="w-8 h-8" />,
      formats: ["TXT", "CSV", "JSON"],
      aiModel: "자연어 처리 AI",
      description: "텍스트 데이터 분석 및 의미 추출",
      features: ["감정 분석", "키워드 추출", "문서 분류", "요약 생성"],
      color: "green",
    },
    {
      type: "텍스트",
      icon: <FileText className="w-8 h-8" />,
      formats: ["TXT", "JSON", "XML"],
      aiModel: "언어 모델 AI",
      description: "고급 텍스트 처리 및 생성",
      features: ["문서 요약", "번역", "텍스트 생성", "질의응답"],
      color: "purple",
    },
    {
      type: "음성",
      icon: <Mic className="w-8 h-8" />,
      formats: ["MP3", "JSON", "TXT"],
      aiModel: "음성 인식 AI",
      description: "음성 데이터 분석 및 텍스트 변환",
      features: ["음성-텍스트 변환", "화자 인식", "감정 분석", "음성 품질 분석"],
      color: "orange",
    },
    {
      type: "이미지",
      icon: <ImageIcon className="w-8 h-8" />,
      formats: ["JPG", "JSON", "CSV"],
      aiModel: "컴퓨터 비전 AI",
      description: "이미지 분석 및 객체 인식",
      features: ["객체 탐지", "이미지 분류", "OCR", "얼굴 인식"],
      color: "pink",
    },
    {
      type: "동영상",
      icon: <Video className="w-8 h-8" />,
      formats: ["MP4", "JSON", "CSV"],
      aiModel: "비디오 분석 AI",
      description: "동영상 콘텐츠 분석 및 메타데이터 추출",
      features: ["장면 분석", "행동 인식", "자막 생성", "하이라이트 추출"],
      color: "red",
    },
    {
      type: "GIS",
      icon: <Map className="w-8 h-8" />,
      formats: ["JSON", "CSV", "XML"],
      aiModel: "지리정보 AI",
      description: "지리적 데이터 분석 및 공간 정보 처리",
      features: ["위치 분석", "경로 최적화", "지역별 통계", "공간 패턴 분석"],
      color: "teal",
    },
    {
      type: "기타",
      icon: <MoreHorizontal className="w-8 h-8" />,
      formats: ["기타", "JSON", "CSV"],
      aiModel: "범용 AI",
      description: "다양한 형태의 데이터 처리",
      features: ["맞춤형 분석", "데이터 변환", "패턴 인식", "예측 모델링"],
      color: "gray",
    },
  ]

  // 선택된 유형에 따른 샘플 데이터 생성
  const getSampleData = () => {
    switch (selectedType) {
      case "통계":
        return {
          rawData: [
            { 월: "1월", 매출: 1200, 고객수: 450, 전환율: 3.2 },
            { 월: "2월", 매출: 1350, 고객수: 520, 전환율: 3.8 },
            { 월: "3월", 매출: 1180, 고객수: 480, 전환율: 2.9 },
            { 월: "4월", 매출: 1420, 고객수: 580, 전환율: 4.1 },
            { 월: "5월", 매출: 1580, 고객수: 620, 전환율: 4.5 },
            { 월: "6월", 매출: 1650, 고객수: 680, 전환율: 4.8 },
          ],
          insights: [
            "매출이 6개월간 37.5% 증가했습니다",
            "고객 수는 평균 월 8.5% 성장하고 있습니다",
            "전환율이 지속적으로 개선되고 있습니다",
            "5-6월에 가장 높은 성과를 보였습니다",
          ],
        }
      case "문자":
      case "텍스트":
        return {
          rawData: {
            원본텍스트: "2025년 데이터바우처 지원사업은 중소기업의 디지털 전환을 지원하기 위한 정부 정책사업입니다...",
            키워드: ["데이터바우처", "중소기업", "디지털전환", "AI", "빅데이터", "클라우드"],
            감정분석: { 긍정: 65, 중립: 30, 부정: 5 },
            요약: "정부의 데이터바우처 지원사업을 통해 중소기업의 디지털 전환과 AI 도입을 촉진하는 내용",
          },
          insights: [
            "문서의 전반적인 감정은 긍정적입니다 (65%)",
            "주요 키워드는 '데이터바우처'와 '디지털전환'입니다",
            "정책 지원 관련 내용이 주를 이룹니다",
            "기업 대상 지원사업에 대한 설명이 포함되어 있습니다",
          ],
        }
      case "음성":
        return {
          rawData: {
            음성길이: "3분 24초",
            화자수: 2,
            텍스트변환: "안녕하세요. 오늘은 데이터 분석에 대해 말씀드리겠습니다...",
            감정분석: { 긍정: 70, 중립: 25, 부정: 5 },
            음성품질: "우수 (SNR: 25dB)",
          },
          insights: [
            "음성 품질이 우수하여 정확한 변환이 가능했습니다",
            "2명의 화자가 대화하는 형태입니다",
            "전반적으로 긍정적인 톤의 대화입니다",
            "데이터 분석 관련 전문 용어가 포함되어 있습니다",
          ],
        }
      case "이미지":
        return {
          rawData: {
            이미지크기: "1920x1080",
            탐지된객체: ["사람 (3명)", "자동차 (2대)", "건물 (5개)", "나무 (12그루)"],
            색상분포: { 파란색: 35, 녹색: 28, 회색: 20, 기타: 17 },
            품질점수: 92,
          },
          insights: [
            "고품질 이미지로 객체 탐지 정확도가 높습니다",
            "도시 환경의 일상적인 장면입니다",
            "자연 요소(나무)와 인공 구조물이 조화를 이룹니다",
            "색상 분포가 균형적으로 구성되어 있습니다",
          ],
        }
      default:
        return {
          rawData: { 처리완료: "성공", 데이터건수: 1247, 처리시간: "2.3초" },
          insights: ["데이터 처리가 성공적으로 완료되었습니다", "총 1,247건의 데이터를 처리했습니다"],
        }
    }
  }

  // 로딩 화면 컴포넌트
  const LoadingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md w-full mx-auto text-center">
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <RefreshCw className="w-10 h-10 text-white animate-spin" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">AI 데이터 가공 중</h2>
          <p className="text-gray-600 mb-6">
            {selectedType} 유형의 {selectedFormat} 형식으로 데이터를 처리하고 있습니다
          </p>

          <div className="space-y-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>진행률</span>
              <span>{Math.round(loadingProgress)}%</span>
            </div>
            <Progress value={loadingProgress} className="h-3" />

            <div className="space-y-2 text-sm text-gray-500">
              {loadingProgress > 20 && (
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  파일 분석 완료
                </div>
              )}
              {loadingProgress > 50 && (
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  AI 모델 적용 중
                </div>
              )}
              {loadingProgress > 80 && (
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  결과 생성 중
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center text-sm text-blue-700">
              <Brain className="w-4 h-4 mr-2" />
              {dataProcessingOptions.find((opt) => opt.type === selectedType)?.aiModel} 활용 중
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Step 1: 데이터 소스 선택
  const Step1DataSource = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">InnoPick</h1>
              <p className="text-sm text-gray-600">AI로 만들기</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <Home className="w-4 h-4 mr-2" />홈
          </Button>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">AI로 만들기</h2>
            <p className="text-xl text-gray-600">어떻게 시작하시겠어요?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="opacity-40 pointer-events-none border-2 border-gray-200">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Type className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl">텍스트로 붙혀넣기</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">노트, 개요 또는 기존 콘텐츠에서 만들기</p>
                <div className="flex justify-center">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="opacity-40 pointer-events-none border-2 border-gray-200">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl">생성</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">몇 초 만에 한 줄 프롬프트에서 만들기</p>
                <div className="flex justify-center">
                  <div className="relative">
                    <Badge className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white border-0 animate-pulse shadow-lg">
                      <Sparkles className="w-3 h-3 mr-1" />
                      인기
                    </Badge>
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full blur opacity-30 animate-pulse"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 border-2 border-green-500 ring-2 ring-green-400 ring-offset-2 shadow-lg"
              onClick={() => {
                setSelectedDataSource("file")
                setCurrentStep(2)
              }}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-xl">파일 또는 URL 가져오기</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">기존 문서, 프레젠테이션 또는 웹 페이지 가져오기</p>
                <div className="flex justify-center">
                  <Plus className="w-5 h-5 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )

  // Step 2: 파일 업로드 방식 선택
  const Step2FileUpload = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              뒤로
            </Button>
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">InnoPick</h1>
              <p className="text-sm text-gray-600">AI로 가져오기</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-600">변환하는 파일 선택하기</div>
            <HelpCircle className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">AI로 가져오기</h2>
            <p className="text-xl text-gray-600">변환하는 파일 선택하기</p>
          </div>

          {/* 숨겨진 파일 입력 */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.pptx,.docx,.txt"
            onChange={handleFileUpload}
            className="hidden"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card
              className="cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-105 border-2 border-purple-500 ring-2 ring-purple-400 ring-offset-2 shadow-lg"
              onClick={() => fileInputRef.current?.click()}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-10 h-10 text-purple-600" />
                </div>
                <CardTitle className="text-xl">파일 업로드</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    PowerPoint PPTX
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Word 문서
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    PDF
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <Upload className="w-5 h-5 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="opacity-40 pointer-events-none">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <HardDrive className="w-10 h-10 text-blue-600" />
                </div>
                <CardTitle className="text-xl">드라이브에서 가져오기</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Google Slides
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Google 문서
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <Search className="w-5 h-5 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="opacity-40 pointer-events-none">
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Link className="w-10 h-10 text-green-600" />
                </div>
                <CardTitle className="text-xl">URL에서 가져오기</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    웹페이지
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    블로그 게시물 또는 기사
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Notion 문서(공개 전용)
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <Plus className="w-5 h-5 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-500">파일이 지원되지 않으면 텍스트를 복사하기 수도 있어요.</p>
          </div>
        </div>
      </div>
    </div>
  )

  // Step 3: 데이터 가공 형태 선택
  const Step3DataProcessing = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              뒤로
            </Button>
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">InnoPick</h1>
              <p className="text-sm text-gray-600">데이터 가공 형태 선택</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Progress value={75} className="w-32 h-2" />
            <span className="text-sm text-gray-600">3/4</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* 업로드된 파일 표시 */}
        <div className="mb-8">
          <div className="bg-white rounded-lg p-4 border border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {uploadedFileName || "2.(공모안내서) 2025년 데이터바우처 지원사업 수요기업 공모안내서.pdf"}
                </p>
                <p className="text-sm text-gray-600">업로드 완료</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">어떤 데이터 가공 형태를 원하시나요?</h2>
          <p className="text-lg text-gray-600">데이터 유형과 출력 형식을 선택하여 최적의 AI 모델을 활용하세요</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dataProcessingOptions.map((option, index) => (
            <Card
              key={option.type}
              className={`transition-all duration-200 border-2 ${
                option.type !== "문자"
                  ? "opacity-40 pointer-events-none border-gray-200"
                  : selectedType === option.type
                    ? "cursor-pointer hover:shadow-xl hover:scale-105 border-green-500 bg-green-50 ring-2 ring-green-400 ring-offset-2 shadow-lg"
                    : "cursor-pointer hover:shadow-xl hover:scale-105 border-green-400 ring-2 ring-green-300 ring-offset-2 shadow-md"
              }`}
              onClick={() => option.type === "문자" && setSelectedType(option.type)}
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 bg-gradient-to-br from-${option.color}-100 to-${option.color}-200 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                >
                  <div className={`text-${option.color}-600`}>{option.icon}</div>
                </div>
                <CardTitle className="text-lg">{option.type}</CardTitle>
                <Badge variant="outline" className={`text-${option.color}-600 border-${option.color}-600`}>
                  {option.aiModel}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">{option.description}</p>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-2">지원 형식:</p>
                    <div className="flex flex-wrap gap-1">
                      {option.formats.map((format) => (
                        <Badge
                          key={format}
                          variant="secondary"
                          className={`text-xs cursor-pointer ${
                            selectedFormat === format && selectedType === option.type
                              ? `bg-${option.color}-100 text-${option.color}-700`
                              : option.type === "문자" && format === "JSON"
                                ? "bg-green-100 text-green-700 ring-1 ring-green-400 font-semibold"
                                : ""
                          }`}
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedFormat(format)
                            setSelectedType(option.type)
                          }}
                        >
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-700 mb-2">주요 기능:</p>
                    <div className="space-y-1">
                      {option.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs text-gray-600">
                          <div className={`w-1.5 h-1.5 bg-${option.color}-500 rounded-full mr-2`}></div>
                          {feature}
                        </div>
                      ))}
                      {option.features.length > 3 && (
                        <div className="text-xs text-gray-500">+{option.features.length - 3}개 더</div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedType === option.type && (
                  <div className="mt-4 p-3 bg-white rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">AI 모델 활용</span>
                      <Zap className={`w-4 h-4 text-${option.color}-500`} />
                    </div>
                    <p className="text-xs text-gray-600 mb-2">
                      선택된 {option.type} 데이터에 {option.aiModel}을 적용하여 고품질 결과를 제공합니다.
                    </p>
                    <div className="flex items-center text-xs text-green-600">
                      <Target className="w-3 h-3 mr-1" />
                      예상 정확도: 94-98%
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {(!selectedType || !selectedFormat) && (
          <div className="mt-8 bg-gray-50 rounded-lg p-6 border border-gray-200">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-700 mb-2">데이터 유형과 형식을 선택해주세요</h3>
              <p className="text-gray-500">
                위에서 원하는 데이터 유형을 클릭하고, 해당 형식을 선택하면 가공하기 버튼이 활성화됩니다.
              </p>
            </div>
          </div>
        )}

        {selectedType && selectedFormat && (
          <div className="mt-8 bg-white rounded-lg p-6 border border-gray-200">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">선택 완료!</h3>
              <p className="text-gray-600 mb-4">
                <span className="font-medium text-blue-600">{selectedType}</span> 유형의{" "}
                <span className="font-medium text-green-600">{selectedFormat}</span> 형식으로 데이터를 가공합니다.
              </p>
              <div className="flex justify-center space-x-4">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 px-8 py-3 text-lg font-semibold"
                  onClick={handleStartProcessing}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  가공하기
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setSelectedType("")
                    setSelectedFormat("")
                  }}
                >
                  다시 선택
                </Button>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                <p>💡 가공하기를 클릭하면 AI가 데이터를 분석하고 결과를 생성합니다</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  // Step 4: 결과 및 시각화 페이지
  const Step4Results = () => {
    const sampleData = getSampleData() as any

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(3)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                뒤로
              </Button>
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">InnoPick</h1>
                <p className="text-sm text-gray-600">데이터 가공 결과</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-green-600 border-green-600">
                <CheckCircle className="w-3 h-3 mr-1" />
                완료
              </Badge>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                다운로드
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                공유
              </Button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-6">
          {/* 처리 완료 헤더 */}
          <div className="bg-white rounded-lg p-6 mb-8 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">데이터 가공 완료!</h2>
                <p className="text-gray-600">
                  {uploadedFileName || "업로드된 파일"}을 {selectedType} 유형의 {selectedFormat} 형식으로 성공적으로
                  가공했습니다.
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600">처리 완료</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 가공된 데이터 */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    가공된 데이터
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedType === "통계" && (
                    <div className="space-y-4">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left p-2">월</th>
                              <th className="text-left p-2">매출</th>
                              <th className="text-left p-2">고객수</th>
                              <th className="text-left p-2">전환율</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sampleData.rawData.map((row: any, idx: number) => (
                              <tr key={idx} className="border-b">
                                <td className="p-2">{row.월}</td>
                                <td className="p-2">{row.매출.toLocaleString()}만원</td>
                                <td className="p-2">{row.고객수}명</td>
                                <td className="p-2">{row.전환율}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {(selectedType === "문자" || selectedType === "텍스트") && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">추출된 키워드</h4>
                        <div className="flex flex-wrap gap-2">
                          {sampleData.rawData.키워드.map((keyword: string, idx: number) => (
                            <Badge key={idx} variant="secondary">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">문서 요약</h4>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded">{sampleData.rawData.요약}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">감정 분석</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span>긍정</span>
                            <div className="flex items-center space-x-2">
                              <Progress value={sampleData.rawData.감정분석.긍정} className="w-20 h-2" />
                              <span className="text-sm">{sampleData.rawData.감정분석.긍정}%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>중립</span>
                            <div className="flex items-center space-x-2">
                              <Progress value={sampleData.rawData.감정분석.중립} className="w-20 h-2" />
                              <span className="text-sm">{sampleData.rawData.감정분석.중립}%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>부정</span>
                            <div className="flex items-center space-x-2">
                              <Progress value={sampleData.rawData.감정분석.부정} className="w-20 h-2" />
                              <span className="text-sm">{sampleData.rawData.감정분석.부정}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedType === "음성" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">음성 정보</h4>
                          <div className="space-y-1 text-sm">
                            <div>길이: {sampleData.rawData.음성길이}</div>
                            <div>화자 수: {sampleData.rawData.화자수}명</div>
                            <div>품질: {sampleData.rawData.음성품질}</div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">감정 분석</h4>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>긍정</span>
                              <span>{sampleData.rawData.감정분석.긍정}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>중립</span>
                              <span>{sampleData.rawData.감정분석.중립}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>부정</span>
                              <span>{sampleData.rawData.감정분석.부정}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">변환된 텍스트</h4>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded text-sm">{sampleData.rawData.텍스트변환}</p>
                      </div>
                    </div>
                  )}

                  {selectedType === "이미지" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">이미지 정보</h4>
                          <div className="space-y-1 text-sm">
                            <div>크기: {sampleData.rawData.이미지크기}</div>
                            <div>품질 점수: {sampleData.rawData.품질점수}/100</div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">탐지된 객체</h4>
                          <div className="space-y-1 text-sm">
                            {sampleData.rawData.탐지된객체.map((obj: string, idx: number) => (
                              <div key={idx}>{obj}</div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">색상 분포</h4>
                        <div className="space-y-2">
                          {Object.entries(sampleData.rawData.색상분포).map(([color, percentage]: [string, any]) => (
                            <div key={color} className="flex items-center justify-between">
                              <span className="text-sm">{color}</span>
                              <div className="flex items-center space-x-2">
                                <Progress value={percentage} className="w-20 h-2" />
                                <span className="text-sm">{percentage}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* AI 인사이트 */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="w-5 h-5 mr-2" />
                    AI 인사이트
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sampleData.insights.map((insight: string, idx: number) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-gray-700">{insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 처리 통계 */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    처리 통계
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">처리 시간</span>
                      </div>
                      <span className="text-sm font-medium">2.3초</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Target className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">정확도</span>
                      </div>
                      <span className="text-sm font-medium">96.8%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-gray-500" />
                        <span className="text-sm">AI 모델</span>
                      </div>
                      <span className="text-sm font-medium">
                        {dataProcessingOptions.find((opt) => opt.type === selectedType)?.aiModel}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 시각화 섹션 */}
          {selectedType === "통계" && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  데이터 시각화
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center border">
                    <div className="text-center">
                      <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">매출 트렌드 차트</p>
                      <p className="text-xs text-gray-500">6개월간 37.5% 증가</p>
                    </div>
                  </div>
                  <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center border">
                    <div className="text-center">
                      <PieChart className="w-12 h-12 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">고객 분포 차트</p>
                      <p className="text-xs text-gray-500">월별 고객 증가율</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* 다음 단계 제안 */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>다음 단계</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <Download className="w-6 h-6" />
                  <span>결과 다운로드</span>
                  <span className="text-xs text-gray-500">{selectedFormat} 형식으로 저장</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <Eye className="w-6 h-6" />
                  <span>대시보드 생성</span>
                  <span className="text-xs text-gray-500">실시간 모니터링 설정</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                  <Share2 className="w-6 h-6" />
                  <span>팀과 공유</span>
                  <span className="text-xs text-gray-500">협업 및 피드백 수집</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // 현재 단계에 따라 렌더링
  const renderCurrentStep = () => {
    if (isLoading) {
      return <LoadingScreen />
    }

    switch (currentStep) {
      case 1:
        return <Step1DataSource />
      case 2:
        return <Step2FileUpload />
      case 3:
        return <Step3DataProcessing />
      case 4:
        return <Step4Results />
      default:
        return <Step1DataSource />
    }
  }

  return renderCurrentStep()
}
