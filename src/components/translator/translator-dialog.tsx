"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { autoTranslateText } from '@/ai/flows/auto-translate-text';
import { Loader2, Languages } from 'lucide-react';

interface TranslatorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TranslatorDialog({ open, onOpenChange }: TranslatorDialogProps) {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!inputText) return;
    setIsLoading(true);
    setError(null);
    setTranslatedText('');

    try {
      const result = await autoTranslateText({ text: inputText, targetLanguage });
      setTranslatedText(result.translatedText);
    } catch (e) {
      setError('ترجمه با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <Languages className="h-6 w-6" />
            مترجم متن خودکار
          </DialogTitle>
          <DialogDescription>
            متن خود را برای ترجمه به زبان دلخواه وارد کنید. این ویژگی از هوش مصنوعی قدرت می‌گیرد.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="input-text">متن ورودی</Label>
            <Textarea
              id="input-text"
              placeholder="متن خود را اینجا وارد کنید..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={5}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="target-language">زبان مقصد</Label>
            <Select value={targetLanguage} onValueChange={setTargetLanguage}>
              <SelectTrigger id="target-language" className="w-[180px]">
                <SelectValue placeholder="انتخاب زبان" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">انگلیسی</SelectItem>
                <SelectItem value="French">فرانسوی</SelectItem>
                <SelectItem value="German">آلمانی</SelectItem>
                <SelectItem value="Spanish">اسپانیایی</SelectItem>
                <SelectItem value="Arabic">عربی</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="output-text">متن ترجمه شده</Label>
            <Textarea
              id="output-text"
              placeholder="نتیجه ترجمه..."
              value={translatedText}
              readOnly
              rows={5}
              className="bg-muted"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button onClick={handleTranslate} disabled={isLoading || !inputText}>
            {isLoading && <Loader2 className="ms-2 h-4 w-4 animate-spin" />}
            ترجمه
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
