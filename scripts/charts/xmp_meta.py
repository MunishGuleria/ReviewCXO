def xmp(title, page_url, year=None):
    """XMP packet: credit, CC BY 4.0 licence and a link back to the article."""
    import datetime
    year = year or datetime.date.today().year
    lic = "https://creativecommons.org/licenses/by/4.0/"
    terms = "https://www.reviewscxo.com/about/editorial-policy#image-use"
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")
    return f'''<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about=""
 xmlns:dc="http://purl.org/dc/elements/1.1/"
 xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
 xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
 xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/"
 xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"
 photoshop:Credit="Reviews CXO"
 photoshop:Source="{esc(page_url)}"
 xmpRights:Marked="True"
 xmpRights:WebStatement="{lic}">
 <dc:title><rdf:Alt><rdf:li xml:lang="x-default">{esc(title)}</rdf:li></rdf:Alt></dc:title>
 <dc:creator><rdf:Seq><rdf:li>Reviews CXO</rdf:li></rdf:Seq></dc:creator>
 <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">© {year} Reviews CXO. CC BY 4.0. Credit: Reviews CXO, {esc(page_url)}</rdf:li></rdf:Alt></dc:rights>
 <dc:source>{esc(page_url)}</dc:source>
 <xmpRights:UsageTerms><rdf:Alt><rdf:li xml:lang="x-default">Free to reuse under CC BY 4.0 with credit "Source: Reviews CXO" and a link to {esc(page_url)}</rdf:li></rdf:Alt></xmpRights:UsageTerms>
 <Iptc4xmpCore:CreatorContactInfo rdf:parseType="Resource"><Iptc4xmpCore:CiUrlWork>https://www.reviewscxo.com</Iptc4xmpCore:CiUrlWork></Iptc4xmpCore:CreatorContactInfo>
 <plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorName>Reviews CXO</plus:LicensorName><plus:LicensorURL>{terms}</plus:LicensorURL></rdf:li></rdf:Seq></plus:Licensor>
</rdf:Description></rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>'''.encode("utf-8")
