import { useState, useEffect } from 'react';
import { 
  Shield, 
  LogIn, 
  LogOut, 
  Sun, 
  GraduationCap, 
  Bell, 
  Info,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  loginAdmin, 
  logoutAdmin, 
  isAdminLoggedIn, 
  getOpenHeavens,
  getSundaySchoolLessons,
  getAnnouncements,
  getGeneralContent,
  addOpenHeavens,
  addSundaySchoolLesson,
  addAnnouncement,
  updateGeneralContent,
  deleteAnnouncement
} from '@/lib/storage';
import type { Page, OpenHeavensEntry, SundaySchoolLesson, Announcement, GeneralContent } from '@/types';

interface AdminProps {
  onNavigate: (page: Page) => void;
}

export default function Admin({ }: AdminProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('open-heavens');
  const [successMessage, setSuccessMessage] = useState('');

  // Check login status on mount
  useEffect(() => {
    setIsLoggedIn(isAdminLoggedIn());
  }, []);

  const handleLogin = () => {
    if (loginAdmin(username, password)) {
      setIsLoggedIn(true);
      setLoginError('');
      setSuccessMessage('Login successful!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 max-w-md">
          <Card className="border-0 shadow-xl">
            <div className="h-2 bg-gradient-to-r from-amber-500 to-amber-700" />
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-amber-600" />
              </div>
              <CardTitle className="text-2xl">Admin Login</CardTitle>
              <p className="text-gray-500 text-sm">Sign in to manage church content</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {loginError && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {loginError}
                </div>
              )}
              {successMessage && (
                <div className="p-3 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {successMessage}
                </div>
              )}
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
              </div>
              <Button 
                onClick={handleLogin}
                className="w-full bg-amber-600 hover:bg-amber-700"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
              <p className="text-center text-xs text-gray-400">
                Default: admin / rccg2024
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage church content and updates</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            {successMessage}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 flex-wrap h-auto gap-2">
            <TabsTrigger value="open-heavens" className="flex items-center gap-2">
              <Sun className="w-4 h-4" />
              Open Heavens
            </TabsTrigger>
            <TabsTrigger value="sunday-school" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Sunday School
            </TabsTrigger>
            <TabsTrigger value="announcements" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Info className="w-4 h-4" />
              General Content
            </TabsTrigger>
          </TabsList>

          <TabsContent value="open-heavens">
            <OpenHeavensManager onSuccess={(msg) => setSuccessMessage(msg)} />
          </TabsContent>

          <TabsContent value="sunday-school">
            <SundaySchoolManager onSuccess={(msg) => setSuccessMessage(msg)} />
          </TabsContent>

          <TabsContent value="announcements">
            <AnnouncementsManager onSuccess={(msg) => setSuccessMessage(msg)} />
          </TabsContent>

          <TabsContent value="general">
            <GeneralContentManager onSuccess={(msg) => setSuccessMessage(msg)} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Open Heavens Manager
function OpenHeavensManager({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [entries, setEntries] = useState<OpenHeavensEntry[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<OpenHeavensEntry>>({
    date: new Date().toISOString().split('T')[0],
    topic: '',
    memoryVerse: '',
    memoryVerseRef: '',
    bibleReading: '',
    bibleText: '',
    message: '',
    prayerPoints: [''],
    hymn: ''
  });

  useEffect(() => {
    setEntries(getOpenHeavens());
  }, []);

  const handleSave = () => {
    if (!formData.topic || !formData.date) return;
    
    const entry: OpenHeavensEntry = {
      id: Date.now().toString(),
      date: formData.date,
      topic: formData.topic,
      memoryVerse: formData.memoryVerse || '',
      memoryVerseRef: formData.memoryVerseRef || '',
      bibleReading: formData.bibleReading || '',
      bibleText: formData.bibleText || '',
      message: formData.message || '',
      prayerPoints: formData.prayerPoints?.filter(p => p) || [],
      hymn: formData.hymn
    };
    
    addOpenHeavens(entry);
    setEntries(getOpenHeavens());
    setIsEditing(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      topic: '',
      memoryVerse: '',
      memoryVerseRef: '',
      bibleReading: '',
      bibleText: '',
      message: '',
      prayerPoints: [''],
      hymn: ''
    });
    onSuccess('Open Heavens entry saved successfully!');
  };

  const addPrayerPoint = () => {
    setFormData({
      ...formData,
      prayerPoints: [...(formData.prayerPoints || []), '']
    });
  };

  const updatePrayerPoint = (index: number, value: string) => {
    const newPoints = [...(formData.prayerPoints || [])];
    newPoints[index] = value;
    setFormData({ ...formData, prayerPoints: newPoints });
  };

  const removePrayerPoint = (index: number) => {
    const newPoints = (formData.prayerPoints || []).filter((_, i) => i !== index);
    setFormData({ ...formData, prayerPoints: newPoints });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-600" />
          Open Heavens Manager
        </CardTitle>
        <Button onClick={() => setIsEditing(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Entry
        </Button>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <Label>Topic</Label>
                <Input
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="Enter topic"
                />
              </div>
            </div>
            
            <div>
              <Label>Memory Verse</Label>
              <Textarea
                value={formData.memoryVerse}
                onChange={(e) => setFormData({ ...formData, memoryVerse: e.target.value })}
                placeholder="Enter memory verse text"
              />
            </div>
            
            <div>
              <Label>Memory Verse Reference</Label>
              <Input
                value={formData.memoryVerseRef}
                onChange={(e) => setFormData({ ...formData, memoryVerseRef: e.target.value })}
                placeholder="e.g., John 3:16"
              />
            </div>
            
            <div>
              <Label>Bible Reading</Label>
              <Input
                value={formData.bibleReading}
                onChange={(e) => setFormData({ ...formData, bibleReading: e.target.value })}
                placeholder="e.g., Mark 11:12-20"
              />
            </div>
            
            <div>
              <Label>Bible Text</Label>
              <Textarea
                value={formData.bibleText}
                onChange={(e) => setFormData({ ...formData, bibleText: e.target.value })}
                placeholder="Enter the Bible passage text"
                rows={6}
              />
            </div>
            
            <div>
              <Label>Message</Label>
              <Textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Enter the devotional message"
                rows={8}
              />
            </div>
            
            <div>
              <Label>Prayer Points</Label>
              <div className="space-y-2">
                {formData.prayerPoints?.map((point, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={point}
                      onChange={(e) => updatePrayerPoint(index, e.target.value)}
                      placeholder={`Prayer point ${index + 1}`}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removePrayerPoint(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addPrayerPoint}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Prayer Point
                </Button>
              </div>
            </div>
            
            <div>
              <Label>Hymn (Optional)</Label>
              <Textarea
                value={formData.hymn}
                onChange={(e) => setFormData({ ...formData, hymn: e.target.value })}
                placeholder="Enter hymn lyrics"
                rows={4}
              />
            </div>
            
            <div className="flex gap-2">
              <Button onClick={handleSave} className="bg-amber-600 hover:bg-amber-700">
                <Save className="w-4 h-4 mr-2" />
                Save Entry
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <ScrollArea className="h-[500px]">
            <div className="space-y-2">
              {entries.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No entries yet. Click &quot;Add New Entry&quot; to create one.</p>
              ) : (
                entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 border rounded-lg hover:bg-gray-50 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium">{entry.topic}</p>
                      <p className="text-sm text-gray-500">{entry.date}</p>
                    </div>
                    <Badge variant="outline">
                      {entry.date === new Date().toISOString().split('T')[0] ? 'Today' : 'Past'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// Sunday School Manager
function SundaySchoolManager({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [lessons, setLessons] = useState<SundaySchoolLesson[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<SundaySchoolLesson>>({
    date: new Date().toISOString().split('T')[0],
    lessonNumber: 1,
    topic: '',
    memoryVerse: '',
    memoryVerseRef: '',
    bibleReading: '',
    introduction: '',
    lessonOutline: [''],
    questions: [{ question: '', answer: '' }]
  });

  useEffect(() => {
    setLessons(getSundaySchoolLessons());
  }, []);

  const handleSave = () => {
    if (!formData.topic || !formData.date) return;
    
    const lesson: SundaySchoolLesson = {
      id: Date.now().toString(),
      date: formData.date,
      lessonNumber: formData.lessonNumber || 1,
      topic: formData.topic,
      memoryVerse: formData.memoryVerse || '',
      memoryVerseRef: formData.memoryVerseRef || '',
      bibleReading: formData.bibleReading || '',
      introduction: formData.introduction || '',
      lessonOutline: formData.lessonOutline?.filter(p => p) || [],
      questions: formData.questions?.filter(q => q.question) || []
    };
    
    addSundaySchoolLesson(lesson);
    setLessons(getSundaySchoolLessons());
    setIsEditing(false);
    resetForm();
    onSuccess('Sunday School lesson saved successfully!');
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      lessonNumber: 1,
      topic: '',
      memoryVerse: '',
      memoryVerseRef: '',
      bibleReading: '',
      introduction: '',
      lessonOutline: [''],
      questions: [{ question: '', answer: '' }]
    });
  };

  const addOutlinePoint = () => {
    setFormData({
      ...formData,
      lessonOutline: [...(formData.lessonOutline || []), '']
    });
  };

  const updateOutlinePoint = (index: number, value: string) => {
    const newPoints = [...(formData.lessonOutline || [])];
    newPoints[index] = value;
    setFormData({ ...formData, lessonOutline: newPoints });
  };

  const removeOutlinePoint = (index: number) => {
    const newPoints = (formData.lessonOutline || []).filter((_, i) => i !== index);
    setFormData({ ...formData, lessonOutline: newPoints });
  };

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [...(formData.questions || []), { question: '', answer: '' }]
    });
  };

  const updateQuestion = (index: number, field: 'question' | 'answer', value: string) => {
    const newQuestions = [...(formData.questions || [])];
    newQuestions[index] = { ...newQuestions[index], [field]: value };
    setFormData({ ...formData, questions: newQuestions });
  };

  const removeQuestion = (index: number) => {
    const newQuestions = (formData.questions || []).filter((_, i) => i !== index);
    setFormData({ ...formData, questions: newQuestions });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-green-600" />
          Sunday School Manager
        </CardTitle>
        <Button onClick={() => setIsEditing(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Lesson
        </Button>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <Label>Lesson Number</Label>
                <Input
                  type="number"
                  value={formData.lessonNumber}
                  onChange={(e) => setFormData({ ...formData, lessonNumber: parseInt(e.target.value) })}
                />
              </div>
            </div>
            
            <div>
              <Label>Topic</Label>
              <Input
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                placeholder="Enter lesson topic"
              />
            </div>
            
            <div>
              <Label>Memory Verse</Label>
              <Textarea
                value={formData.memoryVerse}
                onChange={(e) => setFormData({ ...formData, memoryVerse: e.target.value })}
                placeholder="Enter memory verse"
              />
            </div>
            
            <div>
              <Label>Memory Verse Reference</Label>
              <Input
                value={formData.memoryVerseRef}
                onChange={(e) => setFormData({ ...formData, memoryVerseRef: e.target.value })}
                placeholder="e.g., 2 Timothy 2:15"
              />
            </div>
            
            <div>
              <Label>Bible Reading</Label>
              <Input
                value={formData.bibleReading}
                onChange={(e) => setFormData({ ...formData, bibleReading: e.target.value })}
                placeholder="e.g., Psalm 119:9-16"
              />
            </div>
            
            <div>
              <Label>Introduction</Label>
              <Textarea
                value={formData.introduction}
                onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
                placeholder="Enter lesson introduction"
                rows={4}
              />
            </div>
            
            <div>
              <Label>Lesson Outline</Label>
              <div className="space-y-2">
                {formData.lessonOutline?.map((point, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={point}
                      onChange={(e) => updateOutlinePoint(index, e.target.value)}
                      placeholder={`Outline point ${index + 1}`}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removeOutlinePoint(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addOutlinePoint}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Outline Point
                </Button>
              </div>
            </div>
            
            <div>
              <Label>Review Questions</Label>
              <div className="space-y-4">
                {formData.questions?.map((q, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-2">
                    <div className="flex gap-2">
                      <Input
                        value={q.question}
                        onChange={(e) => updateQuestion(index, 'question', e.target.value)}
                        placeholder={`Question ${index + 1}`}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeQuestion(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <Input
                      value={q.answer}
                      onChange={(e) => updateQuestion(index, 'answer', e.target.value)}
                      placeholder="Answer"
                    />
                  </div>
                ))}
                <Button variant="outline" onClick={addQuestion}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Question
                </Button>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Save Lesson
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <ScrollArea className="h-[500px]">
            <div className="space-y-2">
              {lessons.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No lessons yet. Click &quot;Add New Lesson&quot; to create one.</p>
              ) : (
                lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="p-4 border rounded-lg hover:bg-gray-50 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium">Lesson {lesson.lessonNumber}: {lesson.topic}</p>
                      <p className="text-sm text-gray-500">{lesson.date}</p>
                    </div>
                    <Badge variant="outline">
                      {lesson.date === new Date().toISOString().split('T')[0] ? 'Today' : 'Past'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// Announcements Manager
function AnnouncementsManager({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Announcement>>({
    title: '',
    content: '',
    priority: 'medium',
    imageUrl: '',
    link: ''
  });

  useEffect(() => {
    setAnnouncements(getAnnouncements());
  }, []);

  const handleSave = () => {
    if (!formData.title || !formData.content) return;
    
    const announcement: Announcement = {
      id: editingId || Date.now().toString(),
      title: formData.title,
      content: formData.content,
      date: new Date().toISOString().split('T')[0],
      priority: formData.priority as 'low' | 'medium' | 'high',
      imageUrl: formData.imageUrl,
      link: formData.link
    };
    
    addAnnouncement(announcement);
    setAnnouncements(getAnnouncements());
    setIsEditing(false);
    setEditingId(null);
    resetForm();
    onSuccess(editingId ? 'Announcement updated!' : 'Announcement added!');
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      deleteAnnouncement(id);
      setAnnouncements(getAnnouncements());
      onSuccess('Announcement deleted!');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      priority: 'medium',
      imageUrl: '',
      link: ''
    });
  };

  const startEdit = (announcement: Announcement) => {
    setFormData(announcement);
    setEditingId(announcement.id);
    setIsEditing(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-amber-100 text-amber-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-purple-600" />
          Announcements Manager
        </CardTitle>
        <Button onClick={() => { setIsEditing(true); setEditingId(null); resetForm(); }}>
          <Plus className="w-4 h-4 mr-2" />
          Add Announcement
        </Button>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter announcement title"
              />
            </div>
            
            <div>
              <Label>Content</Label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Enter announcement content"
                rows={6}
              />
            </div>
            
            <div>
              <Label>Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as 'low' | 'medium' | 'high' })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Image URL (Optional)</Label>
              <Input
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            
            <div>
              <Label>Link (Optional)</Label>
              <Input
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                placeholder="https://example.com"
              />
            </div>
            
            <div className="flex gap-2">
              <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
                <Save className="w-4 h-4 mr-2" />
                {editingId ? 'Update' : 'Add'} Announcement
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <ScrollArea className="h-[500px]">
            <div className="space-y-2">
              {announcements.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No announcements yet.</p>
              ) : (
                announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                            {announcement.priority}
                          </span>
                          <span className="text-sm text-gray-500">{announcement.date}</span>
                        </div>
                        <p className="font-medium">{announcement.title}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                      </div>
                      <div className="flex gap-1 ml-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => startEdit(announcement)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(announcement.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// General Content Manager
function GeneralContentManager({ onSuccess }: { onSuccess: (msg: string) => void }) {
  const [activeSection, setActiveSection] = useState('about');
  const [formData, setFormData] = useState<Partial<GeneralContent>>({
    title: '',
    content: ''
  });

  useEffect(() => {
    const allContents = getGeneralContent();
    
    const sectionContent = allContents.find(c => c.section === activeSection);
    if (sectionContent) {
      setFormData(sectionContent);
    } else {
      setFormData({ title: getDefaultTitle(activeSection), content: '' });
    }
  }, [activeSection]);

  const getDefaultTitle = (section: string) => {
    switch (section) {
      case 'about': return 'About RCCG Tabernacle of Praise';
      case 'services': return 'Our Services';
      case 'contact': return 'Contact Us';
      case 'ministries': return 'Our Ministries';
      default: return '';
    }
  };

  const handleSave = () => {
    if (!formData.title || !formData.content) return;
    
    const content: GeneralContent = {
      id: formData.id || Date.now().toString(),
      section: activeSection,
      title: formData.title,
      content: formData.content,
      media: formData.media || [],
      lastUpdated: new Date().toISOString()
    };
    
    updateGeneralContent(content);
    onSuccess('Content updated successfully!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600" />
          General Content Manager
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <Label>Section</Label>
            <Select value={activeSection} onValueChange={setActiveSection}>
              <SelectTrigger>
                <SelectValue placeholder="Select section" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="about">About Us</SelectItem>
                <SelectItem value="services">Services</SelectItem>
                <SelectItem value="contact">Contact</SelectItem>
                <SelectItem value="ministries">Ministries</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label>Title</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter section title"
            />
          </div>
          
          <div>
            <Label>Content</Label>
            <Textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Enter section content"
              rows={12}
            />
            <p className="text-xs text-gray-500 mt-1">
              Use **text** for bold headings. Use - for bullet points.
            </p>
          </div>
          
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Save Content
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
