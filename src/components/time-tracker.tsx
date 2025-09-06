"use client";

import { useState, useEffect, useMemo, type FormEvent } from 'react';
import {
  Calendar as CalendarIcon,
  Play,
  Sparkles,
  Square,
  Loader2,
} from 'lucide-react';
import { format } from 'date-fns';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { clients, projects } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { fetchTaskSuggestionsAction } from '@/app/actions';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';

export default function TimeTracker() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('timer');
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [taskDescription, setTaskDescription] = useState('');
  const [selectedClient, setSelectedClient] = useState<string | undefined>();
  const [date, setDate] = useState<Date | undefined>(new Date());

  // AI Suggestions state
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [keywords, setKeywords] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (!isRunning && time !== 0) {
      clearInterval(interval!);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, time]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleSave = () => {
    if (!selectedClient || !taskDescription || (activeTab === 'timer' && time === 0)) {
       toast({
        title: "Missing Information",
        description: "Please select a client, enter a description, and ensure time is tracked.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Time Entry Saved!",
      description: `Your entry for ${format(new Date(), 'PPP')} has been successfully saved.`,
    });

    // Reset state
    setIsRunning(false);
    setTime(0);
    setTaskDescription('');
    setSelectedClient(undefined);
  };
  
  const handleGetSuggestions = async (e: FormEvent) => {
    e.preventDefault();
    if (!keywords) return;
    setIsSuggesting(true);
    const result = await fetchTaskSuggestionsAction(keywords);
    if (result.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
      setSuggestions([]);
    } else {
      setSuggestions(result.suggestions);
    }
    setIsSuggesting(false);
  };

  const formatTime = (timeInSeconds: number) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    return [hours, minutes, seconds].map((v) => (v < 10 ? '0' + v : v)).join(':');
  };

  const filteredProjects = useMemo(() => {
    if (!selectedClient) return [];
    return projects.filter((p) => p.clientId === selectedClient);
  }, [selectedClient]);

  const commonFields = (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="client">Client</Label>
          <Select onValueChange={setSelectedClient} value={selectedClient}>
            <SelectTrigger id="client">
              <SelectValue placeholder="Select a client" />
            </SelectTrigger>
            <SelectContent>
              {clients.map((client) => (
                <SelectItem key={client.id} value={client.id}>
                  {client.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="project">Project / Matter</Label>
          <Select disabled={!selectedClient}>
            <SelectTrigger id="project">
              <SelectValue placeholder="Select a project" />
            </SelectTrigger>
            <SelectContent>
              {filteredProjects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="description">Task Description</Label>
          <Button variant="ghost" size="sm" onClick={() => setShowSuggestions(!showSuggestions)}>
            <Sparkles className="mr-2 h-4 w-4 text-primary" />
            Smart Suggest
          </Button>
        </div>
        <Textarea
          id="description"
          placeholder="e.g. Drafted motion for summary judgment..."
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
        />
      </div>
      {showSuggestions && (
        <Card className="bg-secondary/50">
          <CardContent className="pt-6">
            <form onSubmit={handleGetSuggestions} className="flex gap-2 mb-4">
              <Input
                placeholder="Enter keywords like 'draft motion' or 'client call'"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
              <Button type="submit" disabled={isSuggesting}>
                {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Suggest'}
              </Button>
            </form>
            {suggestions.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-sm text-muted-foreground">Click to use a suggestion:</p>
                {suggestions.map((s, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className="h-auto text-wrap justify-start"
                    onClick={() => setTaskDescription(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
       <div className="flex items-center space-x-2 pt-2">
          <Switch id="billable-switch" defaultChecked />
          <Label htmlFor="billable-switch">Billable</Label>
        </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Track Your Time</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="timer">Timer</TabsTrigger>
            <TabsTrigger value="manual">Manual Entry</TabsTrigger>
          </TabsList>
          <TabsContent value="timer" className="pt-4">
            <div className="flex items-center justify-between rounded-lg bg-muted p-4">
              <p className="text-4xl font-mono font-semibold tracking-tighter">
                {formatTime(time)}
              </p>
              <Button size="icon" onClick={handleStartStop} className="w-16 h-16">
                {isRunning ? (
                  <Square className="h-8 w-8" />
                ) : (
                  <Play className="h-8 w-8" />
                )}
              </Button>
            </div>
            <Separator className="my-6" />
            {commonFields}
          </TabsContent>
          <TabsContent value="manual" className="pt-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="manual-date">Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'outline'}
                        className={cn(
                          'w-full justify-start text-left font-normal',
                          !date && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (HH:MM)</Label>
                  <Input id="duration" placeholder="01:30" />
                </div>
              </div>
              {commonFields}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" onClick={handleSave}>Save Entry</Button>
      </CardFooter>
    </Card>
  );
}
