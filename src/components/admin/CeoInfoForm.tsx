
import { useState, useRef, useEffect } from 'react';
import { User, Upload, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface CeoInfo {
  id?: string;
  name: string;
  title: string;
  bio: string;
  photo_url?: string | null;
}

const CeoInfoForm = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [ceoInfo, setCeoInfo] = useState<CeoInfo>({
    name: '',
    title: '',
    bio: '',
    photo_url: null
  });
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCeoInfo();
  }, []);

  const fetchCeoInfo = async () => {
    try {
      const { data, error } = await supabase
        .from('ceo_info')
        .select('*')
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching CEO info:', error);
        return;
      }

      if (data) {
        setCeoInfo(data);
      } else {
        // Use default values if no data exists
        setCeoInfo({
          name: 'Bol Philip',
          title: 'Chief Executive Officer, Filotech Corporation',
          bio: 'Bol Philip is a visionary technology leader and the driving force behind Filotech Corporation\'s revolutionary approach to African digital entertainment. With over a decade of experience in technology innovation and cultural preservation, Bol has dedicated his career to bridging the gap between traditional African heritage and cutting-edge digital solutions.',
          photo_url: null
        });
      }
    } catch (error) {
      console.error('Error fetching CEO info:', error);
      toast({
        title: "Error",
        description: "Failed to load CEO information",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Error",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `ceo-photo-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('covers')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('covers')
        .getPublicUrl(fileName);

      setCeoInfo(prev => ({ ...prev, photo_url: publicUrl }));
      
      toast({
        title: "Success",
        description: "CEO photo uploaded successfully!",
      });
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast({
        title: "Error",
        description: "Failed to upload photo",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemovePhoto = () => {
    setCeoInfo(prev => ({ ...prev, photo_url: null }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data: existingData } = await supabase
        .from('ceo_info')
        .select('id')
        .maybeSingle();

      if (existingData) {
        // Update existing record
        const { error } = await supabase
          .from('ceo_info')
          .update({
            name: ceoInfo.name,
            title: ceoInfo.title,
            bio: ceoInfo.bio,
            photo_url: ceoInfo.photo_url,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingData.id);

        if (error) throw error;
      } else {
        // Insert new record
        const { error } = await supabase
          .from('ceo_info')
          .insert({
            name: ceoInfo.name,
            title: ceoInfo.title,
            bio: ceoInfo.bio,
            photo_url: ceoInfo.photo_url
          });

        if (error) throw error;
      }

      toast({
        title: "Success",
        description: "CEO information saved successfully!",
      });
    } catch (error) {
      console.error('Error saving CEO info:', error);
      toast({
        title: "Error",
        description: "Failed to save CEO information",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-800/50 rounded-lg p-6">
        <div className="text-white">Loading CEO information...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <User className="w-5 h-5 mr-2" />
        CEO Information
      </h3>
      
      <div className="space-y-4 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              value={ceoInfo.name}
              onChange={(e) => setCeoInfo(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title
            </label>
            <input
              type="text"
              value={ceoInfo.title}
              onChange={(e) => setCeoInfo(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Biography
          </label>
          <textarea
            value={ceoInfo.bio}
            onChange={(e) => setCeoInfo(prev => ({ ...prev, bio: e.target.value }))}
            rows={4}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Photo
          </label>
          <div className="flex items-center space-x-4">
            {ceoInfo.photo_url ? (
              <div className="relative">
                <img
                  src={ceoInfo.photo_url}
                  alt="CEO"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <button
                  onClick={handleRemovePhoto}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-gray-400" />
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-all disabled:opacity-50"
            >
              <Upload size={16} />
              <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
            </button>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-all disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save CEO Information'}
        </button>
      </div>
    </div>
  );
};

export default CeoInfoForm;
