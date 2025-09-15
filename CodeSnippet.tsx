import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeSnippetProps {
  title: string;
  language: "html" | "css" | "javascript";
  code: string;
}

export default function CodeSnippet({ title, language, code }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatCode = (code: string) => {
    const lines = code.trim().split('\n');
    return lines.map((line, index) => (
      <div key={index} className="flex">
        <span className="text-muted-foreground/50 text-sm mr-4 select-none w-8 text-right">
          {index + 1}
        </span>
        <span className="text-sm">{line}</span>
      </div>
    ));
  };

  const getLanguageColor = (lang: string) => {
    switch (lang) {
      case 'html': return 'text-orange-400';
      case 'css': return 'text-blue-400';
      case 'javascript': return 'text-yellow-400';
      default: return 'text-primary';
    }
  };

  return (
    <div className="bg-card border border-card-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-card-border">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <span className="text-sm font-medium">{title}</span>
          <span className={`text-xs px-2 py-1 rounded ${getLanguageColor(language)} bg-muted/50`}>
            {language.toUpperCase()}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={copyToClipboard}
          className="hover-elevate"
          data-testid={`button-copy-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-400" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="p-4 bg-muted/10 font-mono text-sm overflow-x-auto">
        <div className="space-y-1">
          {formatCode(code)}
        </div>
      </div>
    </div>
  );
}