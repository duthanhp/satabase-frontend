"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Search, SlidersHorizontal, ChevronRight, Columns, Save, X, ChevronLeft } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import { Separator } from "@/components/ui/separator"
import { getAthletes, getAthleteProfilePhotoUrl } from "@/lib/strapi/athlete-client"
import { PageHeader } from "@/components/page-header"

// Define all available columns
const allColumns = [
  { id: "athlete", label: "Athlete", required: true },
  { id: "position", label: "Position(s)" },
  { id: "school", label: "School" },
  { id: "location", label: "Location" },
  { id: "exitVelocity", label: "Exit Velo" },
  { id: "fastballVelocity", label: "Fastball" },
  { id: "time60", label: "60 Time" },
  { id: "infieldVelocity", label: "Infield Velo" },
  { id: "outfieldVelocity", label: "Outfield Velo" },
  { id: "popTime", label: "Pop Time" },
]

// Define positions for filter
const positions = [
  { value: "pitcher", label: "Pitcher" },
  { value: "catcher", label: "Catcher" },
  { value: "first-base", label: "First Base" },
  { value: "second-base", label: "Second Base" },
  { value: "shortstop", label: "Shortstop" },
  { value: "third-base", label: "Third Base" },
  { value: "outfield", label: "Outfield" },
]

// Define states for filter - updated to match Strapi enumeration
const states = [
  { value: "Alabama", label: "Alabama" },
  { value: "Alaska", label: "Alaska" },
  { value: "Arizona", label: "Arizona" },
  { value: "Arkansas", label: "Arkansas" },
  { value: "California", label: "California" },
  { value: "Colorado", label: "Colorado" },
  { value: "Connecticut", label: "Connecticut" },
  { value: "Delaware", label: "Delaware" },
  { value: "Florida", label: "Florida" },
  { value: "Georgia", label: "Georgia" },
  { value: "Hawaii", label: "Hawaii" },
  { value: "Idaho", label: "Idaho" },
  { value: "Illinois", label: "Illinois" },
  { value: "Indiana", label: "Indiana" },
  { value: "Iowa", label: "Iowa" },
  { value: "Kansas", label: "Kansas" },
  { value: "Kentucky", label: "Kentucky" },
  { value: "Louisiana", label: "Louisiana" },
  { value: "Maine", label: "Maine" },
  { value: "Maryland", label: "Maryland" },
  { value: "Massachusetts", label: "Massachusetts" },
  { value: "Michigan", label: "Michigan" },
  { value: "Minnesota", label: "Minnesota" },
  { value: "Mississippi", label: "Mississippi" },
  { value: "Missouri", label: "Missouri" },
  { value: "Montana", label: "Montana" },
  { value: "Nebraska", label: "Nebraska" },
  { value: "Nevada", label: "Nevada" },
  { value: "New Hampshire", label: "New Hampshire" },
  { value: "New Jersey", label: "New Jersey" },
  { value: "New Mexico", label: "New Mexico" },
  { value: "New York", label: "New York" },
  { value: "North Carolina", label: "North Carolina" },
  { value: "North Dakota", label: "North Dakota" },
  { value: "Ohio", label: "Ohio" },
  { value: "Oklahoma", label: "Oklahoma" },
  { value: "Oregon", label: "Oregon" },
  { value: "Pennsylvania", label: "Pennsylvania" },
  { value: "Rhode Island", label: "Rhode Island" },
  { value: "South Carolina", label: "South Carolina" },
  { value: "South Dakota", label: "South Dakota" },
  { value: "Tennessee", label: "Tennessee" },
  { value: "Texas", label: "Texas" },
  { value: "Utah", label: "Utah" },
  { value: "Vermont", label: "Vermont" },
  { value: "Virginia", label: "Virginia" },
  { value: "Washington", label: "Washington" },
  { value: "West Virginia", label: "West Virginia" },
  { value: "Wisconsin", label: "Wisconsin" },
  { value: "Wyoming", label: "Wyoming" },
]

// Define verification options
const verificationOptions = [
  { value: "all", label: "All Players" },
  { value: "verified", label: "Verified Only" },
]

// Helper function to get the most recent stats from an array or single object
function getMostRecentStats(statsData: any) {
  if (!statsData || (Array.isArray(statsData) && statsData.length === 0)) {
    return null
  }

  if (!Array.isArray(statsData)) {
    return statsData
  }

  if (statsData.length === 1) {
    return statsData[0]
  }

  try {
    const sortedStats = [...statsData].sort((a, b) => {
      const dateA = new Date(a.hittingDate || a.fieldingDate || a.pitchingDate || 0)
      const dateB = new Date(b.hittingDate || b.fieldingDate || a.pitchingDate || 0)
      return dateB.getTime() - dateA.getTime()
    })
    return sortedStats[0]
  } catch (error) {
    console.error("Error sorting stats by date:", error)
    return statsData[0]
  }
}

export default function BaseballSearchPage() {
  const { toast } = useToast()

  // State for search query
  const [searchQuery, setSearchQuery] = useState("")

  // State for selected columns
  const [selectedColumns, setSelectedColumns] = useState<string[]>([])

  // State for column sidebar
  const [columnSidebarOpen, setColumnSidebarOpen] = useState(false)

  // State for filters
  const [filters, setFilters] = useState({
    position: "all",
    state: "all",
    verified: "all",
    exitVelocity: 70,
    time60: 8.0,
    shuttle: 6.0,
    broadJump: 6.0,
    infieldVelocity: 70,
    outfieldVelocity: 75,
    catcherVelocity: 65,
    popTime: 2.5,
    fastballVelocity: 65,
    curveball: 60,
    slider: 70,
    changeup: 60,
    splitter: 70,
  })

  // State for sorting
  const [sortBy, setSortBy] = useState("name-asc")

  // State for active filters
  const [activeFilters, setActiveFilters] = useState<{ id: string; label: string; value: string }[]>([])

  // State for athletes
  const [athletes, setAthletes] = useState<any[]>([])

  // State for filtered athletes
  const [filteredAthletes, setFilteredAthletes] = useState<any[]>([])

  // State for loading
  const [isLoading, setIsLoading] = useState(true)

  // Add a state to control the filter sidebar
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [totalAthletes, setTotalAthletes] = useState(0)
  const pageSize = 25

  // Initialize columns from localStorage or defaults
  useEffect(() => {
    const savedColumns = localStorage.getItem("statabase-columns")
    if (savedColumns) {
      setSelectedColumns(JSON.parse(savedColumns))
    } else {
      // Default columns if nothing is saved
      setSelectedColumns(["athlete", "position", "school", "location", "exitVelocity", "fastballVelocity", "time60"])
    }
  }, [])

  // Fetch athletes from Strapi with pagination
  useEffect(() => {
    async function fetchAthletes() {
      try {
        setIsLoading(true)

        const response = await getAthletes(currentPage, pageSize)

        if (!response.data || !Array.isArray(response.data)) {
          console.error("No athlete data returned from API")
          setAthletes([])
          setFilteredAthletes([])
          setTotalPages(0)
          setTotalAthletes(0)
          setIsLoading(false)
          return
        }

        // Transform the data for the UI
        const transformedAthletes = response.data.map((athlete: any) => {
          // Get the most recent stats for each category
          const recentHittingStats = getMostRecentStats(athlete.hitting)
          const recentFieldingStats = getMostRecentStats(athlete.fielding)
          const recentPitchingStats = getMostRecentStats(athlete.pitching)

          // Extract slug from WebTools url_alias instead of generating it
          const getSlugFromUrlAlias = (urlAlias: any[]) => {
            if (!urlAlias || !Array.isArray(urlAlias) || urlAlias.length === 0) {
              // Fallback to generated slug if no WebTools slug exists
              return `${athlete.firstName?.toLowerCase() || ""}-${athlete.lastName?.toLowerCase() || ""}`
                .replace(/[^a-z0-9-]/g, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "")
            }

            // Extract slug from url_path (remove leading slash)
            const urlPath = urlAlias[0].url_path
            return urlPath.startsWith("/") ? urlPath.substring(1) : urlPath
          }

          return {
            id: athlete.documentId,
            slug: getSlugFromUrlAlias(athlete.url_alias),
            firstName: athlete.firstName || "",
            lastName: athlete.lastName || "",
            isVerified: Boolean(athlete.verified),
            positions: Array.isArray(athlete.positions) ? athlete.positions : [],
            school: athlete.currentSchool || athlete.highSchool || "Not specified",
            location: [athlete.city, athlete.state].filter(Boolean).join(", ") || "Not specified",
            state: athlete.state || "",
            stats: {
              // Hitting stats
              exitVelocity: recentHittingStats?.exitVelocity || null,
              time60: recentHittingStats?.time60 || null,
              shuttle: recentHittingStats?.shuttle || null,
              broadJump: recentHittingStats?.broadJump || null,

              // Fielding stats
              infieldVelocity: recentFieldingStats?.infieldVelocity || null,
              outfieldVelocity: recentFieldingStats?.outfieldVelocity || null,
              catcherVelocity: recentFieldingStats?.catcherVelocity || null,
              popTime: recentFieldingStats?.popTime || null,

              // Pitching stats
              fastballVelocity: recentPitchingStats?.fastballVelocity || null,
              curveball: recentPitchingStats?.curveball || null,
              slider: recentPitchingStats?.slider || null,
              changeup: recentPitchingStats?.changeup || null,
              splitter: recentPitchingStats?.splitter || null,
            },
            profileImage: getAthleteProfilePhotoUrl(athlete.profilePhoto),
            hasUser: !!athlete.user,
          }
        })

        setAthletes(transformedAthletes)
        setFilteredAthletes(transformedAthletes)
        setTotalPages(response.pagination.pageCount)
        setTotalAthletes(response.pagination.total)
      } catch (error) {
        console.error("Error fetching athletes:", error)
        toast({
          title: "Error",
          description: "Failed to load athletes. Please try again later.",
          variant: "destructive",
        })
        setAthletes([])
        setFilteredAthletes([])
        setTotalPages(0)
        setTotalAthletes(0)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAthletes()
  }, [currentPage, toast])

  // Apply filters when they change (but not when page changes)
  useEffect(() => {
    applyFilters()
  }, [filters, searchQuery, athletes, sortBy])

  // Reset to page 1 when filters change
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1)
    }
  }, [filters, searchQuery, sortBy])

  // Apply filters to athletes
  const applyFilters = () => {
    if (athletes.length === 0) return

    let filtered = [...athletes]

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (athlete) =>
          athlete.firstName.toLowerCase().includes(query) ||
          athlete.lastName.toLowerCase().includes(query) ||
          athlete.school.toLowerCase().includes(query) ||
          athlete.location.toLowerCase().includes(query),
      )
    }

    // Apply position filter
    if (filters.position && filters.position !== "all") {
      filtered = filtered.filter((athlete) =>
        athlete.positions.some((pos: string) => pos.toLowerCase().includes(filters.position.toLowerCase())),
      )
    }

    // Apply state filter
    if (filters.state && filters.state !== "all") {
      filtered = filtered.filter((athlete) => athlete.state === filters.state)
    }

    // Apply verification filter
    if (filters.verified === "verified") {
      filtered = filtered.filter((athlete) => athlete.isVerified)
    }

    // Apply numeric filters - only show players who have the stat AND meet the criteria
    filtered = filtered.filter((athlete) => {
      // Exit velocity filter
      if (filters.exitVelocity > 70) {
        if (!athlete.stats.exitVelocity || athlete.stats.exitVelocity < filters.exitVelocity) {
          return false
        }
      }

      // 60-yard time filter
      if (filters.time60 < 8.0) {
        if (!athlete.stats.time60 || athlete.stats.time60 > filters.time60) {
          return false
        }
      }

      // Shuttle time filter
      if (filters.shuttle < 6.0) {
        if (!athlete.stats.shuttle || athlete.stats.shuttle > filters.shuttle) {
          return false
        }
      }

      // Broad jump filter
      if (filters.broadJump > 6.0) {
        if (!athlete.stats.broadJump || athlete.stats.broadJump < filters.broadJump) {
          return false
        }
      }

      // Infield velocity filter
      if (filters.infieldVelocity > 70) {
        if (!athlete.stats.infieldVelocity || athlete.stats.infieldVelocity < filters.infieldVelocity) {
          return false
        }
      }

      // Outfield velocity filter
      if (filters.outfieldVelocity > 75) {
        if (!athlete.stats.outfieldVelocity || athlete.stats.outfieldVelocity < filters.outfieldVelocity) {
          return false
        }
      }

      // Catcher velocity filter
      if (filters.catcherVelocity > 65) {
        if (!athlete.stats.catcherVelocity || athlete.stats.catcherVelocity < filters.catcherVelocity) {
          return false
        }
      }

      // Pop time filter
      if (filters.popTime < 2.5) {
        if (!athlete.stats.popTime || athlete.stats.popTime > filters.popTime) {
          return false
        }
      }

      // Fastball velocity filter
      if (filters.fastballVelocity > 65) {
        if (!athlete.stats.fastballVelocity || athlete.stats.fastballVelocity < filters.fastballVelocity) {
          return false
        }
      }

      // Curveball filter
      if (filters.curveball > 60) {
        if (!athlete.stats.curveball || athlete.stats.curveball < filters.curveball) {
          return false
        }
      }

      // Slider filter
      if (filters.slider > 70) {
        if (!athlete.stats.slider || athlete.stats.slider < filters.slider) {
          return false
        }
      }

      // Changeup filter
      if (filters.changeup > 60) {
        if (!athlete.stats.changeup || athlete.stats.changeup < filters.changeup) {
          return false
        }
      }

      // Splitter filter
      if (filters.splitter > 70) {
        if (!athlete.stats.splitter || athlete.stats.splitter < filters.splitter) {
          return false
        }
      }

      return true
    })

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`)
        case "name-desc":
          return `${b.firstName} ${b.lastName}`.localeCompare(`${a.firstName} ${a.lastName}`)
        case "exit-velocity":
          return (b.stats.exitVelocity || 0) - (a.stats.exitVelocity || 0)
        case "fastball":
          return (b.stats.fastballVelocity || 0) - (a.stats.fastballVelocity || 0)
        case "60-time":
          return (a.stats.time60 || 999) - (b.stats.time60 || 999)
        default:
          return 0
      }
    })

    setFilteredAthletes(filtered)

    // Update active filters display
    const newActiveFilters: { id: string; label: string; value: string }[] = []

    if (filters.position && filters.position !== "all") {
      const positionObj = positions.find((p) => p.value === filters.position)
      if (positionObj) {
        newActiveFilters.push({ id: "position", label: "Position", value: positionObj.label })
      }
    }

    if (filters.state && filters.state !== "all") {
      const stateObj = states.find((s) => s.value === filters.state)
      if (stateObj) {
        newActiveFilters.push({ id: "state", label: "State", value: stateObj.label })
      }
    }

    if (filters.verified === "verified") {
      newActiveFilters.push({ id: "verified", label: "Verified", value: "Yes" })
    }

    // Add numeric filter badges
    if (filters.exitVelocity > 70) {
      newActiveFilters.push({ id: "exitVelocity", label: "Exit Velo", value: `≥ ${filters.exitVelocity} mph` })
    }

    if (filters.time60 < 8.0) {
      newActiveFilters.push({ id: "time60", label: "60 Time", value: `≤ ${filters.time60} sec` })
    }

    if (filters.shuttle < 6.0) {
      newActiveFilters.push({ id: "shuttle", label: "Shuttle", value: `≤ ${filters.shuttle} sec` })
    }

    if (filters.broadJump > 6.0) {
      newActiveFilters.push({ id: "broadJump", label: "Broad Jump", value: `≥ ${filters.broadJump} ft` })
    }

    if (filters.infieldVelocity > 70) {
      newActiveFilters.push({ id: "infieldVelocity", label: "Infield Velo", value: `≥ ${filters.infieldVelocity} mph` })
    }

    if (filters.outfieldVelocity > 75) {
      newActiveFilters.push({
        id: "outfieldVelocity",
        label: "Outfield Velo",
        value: `≥ ${filters.outfieldVelocity} mph`,
      })
    }

    if (filters.catcherVelocity > 65) {
      newActiveFilters.push({
        id: "catcherVelocity",
        label: "Catcher Velo",
        value: `≥ ${filters.catcherVelocity} mph`,
      })
    }

    if (filters.popTime < 2.5) {
      newActiveFilters.push({ id: "popTime", label: "Pop Time", value: `≤ ${filters.popTime} sec` })
    }

    if (filters.fastballVelocity > 65) {
      newActiveFilters.push({
        id: "fastballVelocity",
        label: "Fastball",
        value: `≥ ${filters.fastballVelocity} mph`,
      })
    }

    if (filters.curveball > 60) {
      newActiveFilters.push({ id: "curveball", label: "Curveball", value: `≥ ${filters.curveball} mph` })
    }

    if (filters.slider > 70) {
      newActiveFilters.push({ id: "slider", label: "Slider", value: `≥ ${filters.slider} mph` })
    }

    if (filters.changeup > 60) {
      newActiveFilters.push({ id: "changeup", label: "Changeup", value: `≥ ${filters.changeup} mph` })
    }

    if (filters.splitter > 70) {
      newActiveFilters.push({ id: "splitter", label: "Splitter", value: `≥ ${filters.splitter} mph` })
    }

    setActiveFilters(newActiveFilters)
  }

  // Save column preferences
  const saveColumnPreferences = () => {
    localStorage.setItem("statabase-columns", JSON.stringify(selectedColumns))
    toast({
      title: "Column preferences saved",
      description: "Your table view preferences have been saved.",
      duration: 3000,
    })
    setColumnSidebarOpen(false)
  }

  // Toggle column selection
  const toggleColumn = (columnId: string, checked: boolean) => {
    if (checked) {
      setSelectedColumns([...selectedColumns, columnId])
    } else {
      setSelectedColumns(selectedColumns.filter((id) => id !== columnId))
    }
  }

  // Check if a column is selected
  const isColumnSelected = (columnId: string) => {
    return selectedColumns.includes(columnId)
  }

  // Get stat value based on column ID
  const getStatValue = (athlete: any, columnId: string) => {
    switch (columnId) {
      case "exitVelocity":
        return athlete.stats.exitVelocity ? `${athlete.stats.exitVelocity} mph` : "-"
      case "fastballVelocity":
        return athlete.stats.fastballVelocity ? `${athlete.stats.fastballVelocity} mph` : "-"
      case "time60":
        return athlete.stats.time60 ? `${athlete.stats.time60} sec` : "-"
      case "infieldVelocity":
        return athlete.stats.infieldVelocity ? `${athlete.stats.infieldVelocity} mph` : "-"
      case "outfieldVelocity":
        return athlete.stats.outfieldVelocity ? `${athlete.stats.outfieldVelocity} mph` : "-"
      case "popTime":
        return athlete.stats.popTime ? `${athlete.stats.popTime} sec` : "-"
      default:
        return "-"
    }
  }

  // Update filter value
  const updateFilter = (id: string, value: any) => {
    setFilters((prev) => ({ ...prev, [id]: value }))
  }

  // Remove a filter
  const removeFilter = (id: string) => {
    switch (id) {
      case "position":
      case "state":
        updateFilter(id, "all")
        break
      case "verified":
        updateFilter(id, "all")
        break
      case "exitVelocity":
        updateFilter(id, 70)
        break
      case "time60":
        updateFilter(id, 8.0)
        break
      case "shuttle":
        updateFilter(id, 6.0)
        break
      case "broadJump":
        updateFilter(id, 6.0)
        break
      case "infieldVelocity":
        updateFilter(id, 70)
        break
      case "outfieldVelocity":
        updateFilter(id, 75)
        break
      case "catcherVelocity":
        updateFilter(id, 65)
        break
      case "popTime":
        updateFilter(id, 2.5)
        break
      case "fastballVelocity":
        updateFilter(id, 65)
        break
      case "curveball":
        updateFilter(id, 60)
        break
      case "slider":
        updateFilter(id, 70)
        break
      case "changeup":
        updateFilter(id, 60)
        break
      case "splitter":
        updateFilter(id, 70)
        break
      default:
        break
    }
  }

  // Update the applyFiltersFromSidebar function to close the sidebar
  const applyFiltersFromSidebar = () => {
    applyFilters()
    setFilterSidebarOpen(false)
  }

  // Pagination handlers
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

      if (startPage > 1) {
        pages.push(1)
        if (startPage > 2) pages.push("...")
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) pages.push("...")
        pages.push(totalPages)
      }
    }

    return pages
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="container py-8">
        <PageHeader>Search Athletes</PageHeader>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <PageHeader>Search Athletes</PageHeader>

      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-4 mt-8">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search by name, school, or location..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Sheet open={filterSidebarOpen} onOpenChange={setFilterSidebarOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-transparent"
                onClick={() => setFilterSidebarOpen(true)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col h-full">
                <SheetHeader className="flex-shrink-0">
                  <SheetTitle>Filter Players</SheetTitle>
                  <SheetDescription>Narrow down your search with specific criteria</SheetDescription>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto mt-6 pr-2">
                  <div className="space-y-8 pb-8">
                    {/* Basic Filters */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium">Basic Filters</h3>
                      <div className="space-y-2">
                        <Label>Position</Label>
                        <Select value={filters.position} onValueChange={(value) => updateFilter("position", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select position" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Positions</SelectItem>
                            {positions.map((position) => (
                              <SelectItem key={position.value} value={position.value}>
                                {position.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>State</Label>
                        <Select value={filters.state} onValueChange={(value) => updateFilter("state", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All States</SelectItem>
                            {states.map((state) => (
                              <SelectItem key={state.value} value={state.value}>
                                {state.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Verified Only</Label>
                        <Select value={filters.verified} onValueChange={(value) => updateFilter("verified", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="All players" />
                          </SelectTrigger>
                          <SelectContent>
                            {verificationOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    {/* Hitting & Running Stats */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium">Hitting & Running Stats</h3>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Exit Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.exitVelocity}+</span>
                        </div>
                        <Slider
                          value={[filters.exitVelocity]}
                          min={75}
                          max={95}
                          step={1}
                          onValueChange={(value) => updateFilter("exitVelocity", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>60-Yard Dash (seconds)</Label>
                          <span className="text-sm text-muted-foreground">{filters.time60} or less</span>
                        </div>
                        <Slider
                          value={[filters.time60]}
                          min={6.0}
                          max={7.5}
                          step={0.1}
                          onValueChange={(value) => updateFilter("time60", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>5-10-5 Shuttle (seconds)</Label>
                          <span className="text-sm text-muted-foreground">{filters.shuttle} or less</span>
                        </div>
                        <Slider
                          value={[filters.shuttle]}
                          min={4.0}
                          max={5.5}
                          step={0.1}
                          onValueChange={(value) => updateFilter("shuttle", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Broad Jump (feet)</Label>
                          <span className="text-sm text-muted-foreground">{filters.broadJump}+</span>
                        </div>
                        <Slider
                          value={[filters.broadJump]}
                          min={7.0}
                          max={10.0}
                          step={0.1}
                          onValueChange={(value) => updateFilter("broadJump", value[0])}
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Fielding Stats */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium">Fielding Stats</h3>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Infield Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.infieldVelocity}+</span>
                        </div>
                        <Slider
                          value={[filters.infieldVelocity]}
                          min={70}
                          max={90}
                          step={1}
                          onValueChange={(value) => updateFilter("infieldVelocity", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Outfield Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.outfieldVelocity}+</span>
                        </div>
                        <Slider
                          value={[filters.outfieldVelocity]}
                          min={75}
                          max={95}
                          step={1}
                          onValueChange={(value) => updateFilter("outfieldVelocity", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Catcher Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.catcherVelocity}+</span>
                        </div>
                        <Slider
                          value={[filters.catcherVelocity]}
                          min={70}
                          max={85}
                          step={1}
                          onValueChange={(value) => updateFilter("catcherVelocity", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Pop Time (seconds)</Label>
                          <span className="text-sm text-muted-foreground">{filters.popTime} or less</span>
                        </div>
                        <Slider
                          value={[filters.popTime]}
                          min={1.8}
                          max={2.2}
                          step={0.01}
                          onValueChange={(value) => updateFilter("popTime", value[0])}
                        />
                      </div>
                    </div>

                    <Separator />

                    {/* Pitching Stats */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium">Pitching Stats</h3>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Fastball Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.fastballVelocity}+</span>
                        </div>
                        <Slider
                          value={[filters.fastballVelocity]}
                          min={70}
                          max={95}
                          step={1}
                          onValueChange={(value) => updateFilter("fastballVelocity", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Curveball Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.curveball}+</span>
                        </div>
                        <Slider
                          value={[filters.curveball]}
                          min={65}
                          max={80}
                          step={1}
                          onValueChange={(value) => updateFilter("curveball", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Slider Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.slider}+</span>
                        </div>
                        <Slider
                          value={[filters.slider]}
                          min={70}
                          max={85}
                          step={1}
                          onValueChange={(value) => updateFilter("slider", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Changeup Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.changeup}+</span>
                        </div>
                        <Slider
                          value={[filters.changeup]}
                          min={65}
                          max={80}
                          step={1}
                          onValueChange={(value) => updateFilter("changeup", value[0])}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Splitter Velocity (mph)</Label>
                          <span className="text-sm text-muted-foreground">{filters.splitter}+</span>
                        </div>
                        <Slider
                          value={[filters.splitter]}
                          min={70}
                          max={85}
                          step={1}
                          onValueChange={(value) => updateFilter("splitter", value[0])}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 pt-4 border-t mt-4">
                  <Button className="w-full" onClick={applyFiltersFromSidebar}>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name-asc">Name (A-Z)</SelectItem>
              <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              <SelectItem value="exit-velocity">Exit Velocity</SelectItem>
              <SelectItem value="fastball">Fastball Velocity</SelectItem>
              <SelectItem value="60-time">60-Yard Time</SelectItem>
            </SelectContent>
          </Select>

          {/* Column Customization */}
          <Sheet open={columnSidebarOpen} onOpenChange={setColumnSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Columns className="h-4 w-4" />
                <span className="hidden sm:inline">Columns</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col h-full">
                <SheetHeader className="flex-shrink-0">
                  <SheetTitle>Customize Table Columns</SheetTitle>
                  <SheetDescription>
                    Select which columns to display in the table. Your preferences will be saved for future visits.
                  </SheetDescription>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto py-6">
                  <div className="space-y-4">
                    {allColumns.map((column) => (
                      <div key={column.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`column-${column.id}`}
                          checked={isColumnSelected(column.id)}
                          onCheckedChange={(checked) => {
                            if (column.required) return
                            toggleColumn(column.id, checked as boolean)
                          }}
                          disabled={column.required}
                        />
                        <Label htmlFor={`column-${column.id}`} className={column.required ? "font-medium" : ""}>
                          {column.label}
                          {column.required && <span className="text-xs text-muted-foreground ml-2">(Required)</span>}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-shrink-0 pt-4 border-t">
                  <Button onClick={saveColumnPreferences} className="w-full flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Save Column Preferences
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {activeFilters.map((filter) => (
              <Badge
                key={filter.id}
                variant="outline"
                className="flex items-center gap-1 px-2 py-1 rounded-md bg-muted/50"
              >
                <span className="text-xs font-medium">
                  {filter.label}: {filter.value}
                </span>
                <button
                  onClick={() => removeFilter(filter.id)}
                  className="ml-1 rounded-full hover:bg-muted p-0.5"
                  aria-label={`Remove ${filter.label} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => {
                setFilters({
                  position: "all",
                  state: "all",
                  verified: "all",
                  exitVelocity: 70,
                  time60: 8.0,
                  shuttle: 6.0,
                  broadJump: 6.0,
                  infieldVelocity: 70,
                  outfieldVelocity: 75,
                  catcherVelocity: 65,
                  popTime: 2.5,
                  fastballVelocity: 65,
                  curveball: 60,
                  slider: 70,
                  changeup: 60,
                  splitter: 70,
                })
                setSearchQuery("")
              }}
            >
              Clear all
            </Button>
          </div>
        </div>
      )}

      {/* Results count and pagination info */}
      <div className="mb-4 flex justify-between items-center text-sm text-muted-foreground">
        <div>
          Showing {filteredAthletes.length} {filteredAthletes.length === 1 ? "athlete" : "athletes"} on page{" "}
          {currentPage} of {totalPages}
        </div>
        <div>Total: {totalAthletes} athletes</div>
      </div>

      {/* Table View for Desktop */}
      <div className="hidden md:block overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Athlete</TableHead>
              {isColumnSelected("position") && <TableHead>Position(s)</TableHead>}
              {isColumnSelected("school") && <TableHead>School</TableHead>}
              {isColumnSelected("location") && <TableHead>Location</TableHead>}
              {isColumnSelected("exitVelocity") && <TableHead className="text-center">Exit Velo</TableHead>}
              {isColumnSelected("fastballVelocity") && <TableHead className="text-center">Fastball</TableHead>}
              {isColumnSelected("time60") && <TableHead className="text-center">60 Time</TableHead>}
              {isColumnSelected("infieldVelocity") && <TableHead className="text-center">Infield Velo</TableHead>}
              {isColumnSelected("outfieldVelocity") && <TableHead className="text-center">Outfield Velo</TableHead>}
              {isColumnSelected("popTime") && <TableHead className="text-center">Pop Time</TableHead>}
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAthletes.length > 0 ? (
              filteredAthletes.map((athlete) => (
                <TableRow key={athlete.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">
                    <Link
                      href={`/baseball/${athlete.slug}`}
                      className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                    >
                      <div className="h-10 w-10 rounded-full overflow-hidden bg-muted relative">
                        <Image
                          src={athlete.profileImage || "https://statabase.b-cdn.net/baseball-demophoto.svg"}
                          alt={`${athlete.firstName} ${athlete.lastName}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="capitalize">
                            {athlete.firstName} {athlete.lastName}
                          </span>
                          {athlete.isVerified && <CheckCircle className="h-3 w-3 text-green-600" />}
                        </div>
                      </div>
                    </Link>
                  </TableCell>

                  {isColumnSelected("position") && <TableCell>{athlete.positions.join(", ")}</TableCell>}
                  {isColumnSelected("school") && <TableCell className="capitalize">{athlete.school}</TableCell>}
                  {isColumnSelected("location") && <TableCell className="capitalize">{athlete.location}</TableCell>}
                  {isColumnSelected("exitVelocity") && (
                    <TableCell className="text-center">{getStatValue(athlete, "exitVelocity")}</TableCell>
                  )}
                  {isColumnSelected("fastballVelocity") && (
                    <TableCell className="text-center">{getStatValue(athlete, "fastballVelocity")}</TableCell>
                  )}
                  {isColumnSelected("time60") && (
                    <TableCell className="text-center">{getStatValue(athlete, "time60")}</TableCell>
                  )}
                  {isColumnSelected("infieldVelocity") && (
                    <TableCell className="text-center">{getStatValue(athlete, "infieldVelocity")}</TableCell>
                  )}
                  {isColumnSelected("outfieldVelocity") && (
                    <TableCell className="text-center">{getStatValue(athlete, "outfieldVelocity")}</TableCell>
                  )}
                  {isColumnSelected("popTime") && (
                    <TableCell className="text-center">{getStatValue(athlete, "popTime")}</TableCell>
                  )}

                  <TableCell>
                    <Link href={`/baseball/${athlete.slug}`} className="inline-flex items-center justify-center">
                      <ChevronRight className="h-4 w-4" />
                      <span className="sr-only">View profile</span>
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={12} className="h-24 text-center">
                  No athletes match your search criteria. Try adjusting your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* List View for Mobile */}
      <div className="md:hidden space-y-4">
        {filteredAthletes.length > 0 ? (
          filteredAthletes.map((athlete) => (
            <div key={athlete.id} className="border rounded-lg p-4 hover:bg-muted/50">
              <Link href={`/baseball/${athlete.slug}`} className="block">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full overflow-hidden bg-muted relative flex-shrink-0">
                    <Image
                      src={athlete.profileImage || "https://statabase.b-cdn.net/baseball-demophoto.svg"}
                      alt={`${athlete.firstName} ${athlete.lastName}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-medium">
                        {athlete.firstName} {athlete.lastName}
                      </span>
                      {athlete.isVerified && <CheckCircle className="h-3 w-3 text-green-600" />}
                    </div>
                    <div className="text-sm text-muted-foreground">{athlete.positions.join(", ")}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </div>

                {isColumnSelected("school") && (
                  <div className="text-sm mb-1">
                    <span className="text-muted-foreground">School:</span>{" "}
                    <span className="capitalize">{athlete.school}</span>
                  </div>
                )}

                {isColumnSelected("location") && (
                  <div className="text-sm mb-3">
                    <span className="text-muted-foreground">Location:</span>{" "}
                    <span className="capitalize">{athlete.location}</span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2 text-sm">
                  {isColumnSelected("exitVelocity") && athlete.stats.exitVelocity && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">Exit Velo</p>
                      <p className="font-medium">{athlete.stats.exitVelocity} mph</p>
                    </div>
                  )}
                  {isColumnSelected("fastballVelocity") && athlete.stats.fastballVelocity && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">Fastball</p>
                      <p className="font-medium">{athlete.stats.fastballVelocity} mph</p>
                    </div>
                  )}
                  {isColumnSelected("time60") && athlete.stats.time60 && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">60 Time</p>
                      <p className="font-medium">{athlete.stats.time60} sec</p>
                    </div>
                  )}
                  {isColumnSelected("infieldVelocity") && athlete.stats.infieldVelocity && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">Infield</p>
                      <p className="font-medium">{athlete.stats.infieldVelocity} mph</p>
                    </div>
                  )}
                  {isColumnSelected("outfieldVelocity") && athlete.stats.outfieldVelocity && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">Outfield</p>
                      <p className="font-medium">{athlete.stats.outfieldVelocity} mph</p>
                    </div>
                  )}
                  {isColumnSelected("popTime") && athlete.stats.popTime && (
                    <div className="bg-muted rounded p-2 text-center">
                      <p className="text-xs text-muted-foreground">Pop Time</p>
                      <p className="font-medium">{athlete.stats.popTime} sec</p>
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="text-center p-8 border rounded-lg bg-muted/20">
            <p>No athletes match your search criteria. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="flex items-center gap-1 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => (
                <div key={index}>
                  {page === "..." ? (
                    <span className="px-2 py-1 text-muted-foreground">...</span>
                  ) : (
                    <Button
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => goToPage(page as number)}
                      className="min-w-[40px]"
                    >
                      {page}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 bg-transparent"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
