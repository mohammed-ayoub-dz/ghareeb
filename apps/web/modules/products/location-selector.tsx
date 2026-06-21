/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useMemo } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { binarySearch } from "@/lib/product-utils";
import { wilaya as wilayasData } from "./data/wilaya";
import { commune as communesData } from "./data/commune";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FieldErrors } from "react-hook-form";

interface Wilaya {
  id: number;
  name_ar: string;
  [key: string]: any;
}

interface Commune {
  id: string;
  ar_name: string;
  wilaya_id: string; 
  [key: string]: any;
}


interface LocationSelectorProps {
  wilayaId: string;
  communeId: string;
  onWilayaSelect: (id: string) => void;
  onCommuneSelect: (id: string) => void;
  errors: any; 
   [key: string]: any;
}

export function LocationSelector({
  wilayaId,
  communeId,
  onWilayaSelect,
  onCommuneSelect,
  errors,
}: LocationSelectorProps) {
  const [wilayaSearch, setWilayaSearch] = useState("");
  const [communeSearch, setCommuneSearch] = useState("");

  const wilayaArray = useMemo<Wilaya[]>(() : any => {
    if (!wilayasData) return [];
    if (Array.isArray(wilayasData)) return wilayasData;
    if (typeof wilayasData === "object") {
      if ("wilayas" in wilayasData && Array.isArray(wilayasData.wilayas)) {
        return wilayasData.wilayas;
      }
      if ("data" in wilayasData && Array.isArray(wilayasData.data)) {
        return wilayasData.data;
      }
      const values = Object.values(wilayasData);
      const found = values.find((v) => Array.isArray(v) && v.length > 0) as Wilaya[] | undefined;
      if (found) return found;
    }
    return [];
  }, []);

  const communeArray = useMemo<Commune[]>(() => {
    if (!communesData) return [];
    if (Array.isArray(communesData)) return communesData;
    if (typeof communesData === "object") {
      if ("communes" in communesData && Array.isArray(communesData.communes)) {
        return communesData.communes;
      }
      if ("data" in communesData && Array.isArray(communesData.data)) {
        return communesData.data;
      }
      const values = Object.values(communesData);
      const found = values.find((v): v is Commune[] => Array.isArray(v) && v.length > 0);
      if (found) return found;
    }
    return [];
  }, []);

  const filteredWilayas = useMemo(() => {
    return binarySearch<Wilaya>(wilayaArray, "name_ar", wilayaSearch);
  }, [wilayaArray, wilayaSearch]);

  const filteredCommunes = useMemo(() => {
    const wilayaCommunes = wilayaId
      ? communeArray.filter((c) => String(c.wilaya_id) === wilayaId)
      : [];
    return binarySearch<Commune>(wilayaCommunes, "ar_name", communeSearch);
  }, [communeArray, wilayaId, communeSearch]);

  const getCommuneName = (id: string) => {
    const commune = filteredCommunes.find((c) => String(c.id) === id);
    return commune?.ar_name || "";
  };

  return (
    <>
      <div>
        <label className="block text-sm font-medium mb-1">الولاية</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className={cn(
                "w-full justify-between",
                !wilayaId && "text-muted-foreground"
              )}
            >
              {wilayaId
                ? wilayaArray.find((w) => String(w.id) === wilayaId)?.name_ar
                : "اختر الولاية"}
              <ChevronsUpDown className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command>
              <CommandInput
                placeholder="ابحث عن ولاية..."
                className="h-9"
                value={wilayaSearch}
                onValueChange={setWilayaSearch}
              />
              <CommandList>
                <ScrollArea>
                  {filteredWilayas.length > 0 ? (
                    <CommandGroup>
                      {filteredWilayas.map((wilaya, index) => (
                        <CommandItem
                          key={wilaya.id}
                          value={String(wilaya.id)}
                          onSelect={() => {
                            onWilayaSelect(String(wilaya.id));
                            setWilayaSearch("");
                          }}
                        >
                          <span className="ml-2 text-muted-foreground text-xs min-w-[24px]">
                            {index + 1}
                          </span>
                          {wilaya.name_ar}
                          <Check
                            className={cn(
                              "mr-auto h-4 w-4",
                              String(wilaya.id) === wilayaId
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                          />
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  ) : (
                    <CommandEmpty>لا توجد ولايات</CommandEmpty>
                  )}
                </ScrollArea>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {errors.wilayaId as any && (
          <p className="text-sm text-red-500 mt-1">{errors.wilayaId.message}</p>
        )}
      </div>

      {wilayaId && (
        <div>
          <label className="block text-sm font-medium mb-1">البلدية</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  "w-full justify-between",
                  !communeId && "text-muted-foreground"
                )}
              >
                {communeId ? getCommuneName(communeId) : "اختر البلدية"}
                <ChevronsUpDown className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
              <Command>
                <CommandInput
                  placeholder="ابحث عن بلدية..."
                  className="h-9"
                  value={communeSearch}
                  onValueChange={setCommuneSearch}
                />
                <CommandList>
                  <ScrollArea>
                    {filteredCommunes.length > 0 ? (
                      <CommandGroup>
                        {filteredCommunes.map((commune, index) => (
                          <CommandItem
                            key={commune.id}
                            value={String(commune.id)}
                            onSelect={() => {
                              onCommuneSelect(String(commune.id));
                              setCommuneSearch("");
                            }}
                          >
                            <span className="ml-2 text-muted-foreground text-xs min-w-[24px]">
                              {index + 1}
                            </span>
                            {commune.ar_name}
                            <Check
                              className={cn(
                                "mr-auto h-4 w-4",
                                String(commune.id) === communeId
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    ) : (
                      <CommandEmpty>
                        {communeSearch
                          ? "لا توجد نتائج"
                          : "لا توجد بلديات لهذه الولاية"}
                      </CommandEmpty>
                    )}
                  </ScrollArea>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          {errors.communeId && (
            <p className="text-sm text-red-500 mt-1">{errors.communeId.message}</p>
          )}
        </div>
      )}
    </>
  );
}